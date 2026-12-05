<?php
declare(strict_types=1);

/**
 * anotherlibrary auth endpoints for PHP 8.1+ (no framework, no Composer).
 *
 *   POST /api/auth/signup | login | logout | forgot | reset      GET /api/auth/me
 *
 * Passwords use password_hash(). Sessions are PHP sessions (HttpOnly, SameSite=Lax cookie).
 * Users are kept in storage/users.json so the project runs anywhere: replace the
 * store_read() / store_write() helpers with PDO or MySQL before you go to production.
 */

const SESSION_SECONDS = 604800;
const RESET_SECONDS = 3600;
const RATE_WINDOW = 600;
const RATE_MAX = 12;
define('STORAGE', dirname(__DIR__) . '/storage');

function respond(int $status, array $json): never
{
    http_response_code($status);
    echo json_encode($json, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $error, int $status = 400): never
{
    respond($status, ['ok' => false, 'error' => $error]);
}

function succeed(array $extra = [], int $status = 200): never
{
    respond($status, ['ok' => true] + $extra);
}

function store_read(string $name): array
{
    $file = STORAGE . "/$name.json";
    if (!is_file($file)) {
        return [];
    }
    $data = json_decode((string) file_get_contents($file), true);
    return is_array($data) ? $data : [];
}

function store_write(string $name, array $value): void
{
    if (!is_dir(STORAGE)) {
        mkdir(STORAGE, 0700, true);
    }
    $file = STORAGE . "/$name.json";
    $tmp = $file . '.' . getmypid() . '.tmp';
    file_put_contents($tmp, json_encode($value, JSON_PRETTY_PRINT), LOCK_EX);
    chmod($tmp, 0600);
    rename($tmp, $file);
}

function clean(mixed $value, int $max): string
{
    return mb_substr(trim((string) ($value ?? '')), 0, $max);
}

function password_problem(string $password): ?string
{
    return (strlen($password) < 8 || strlen($password) > 200) ? 'Use a password with at least 8 characters.' : null;
}

function rate_limited(string $action): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'local';
    $key = hash('sha256', "$ip:$action");
    $now = time();
    $hits = store_read('rate');
    $recent = array_values(array_filter($hits[$key] ?? [], fn ($t) => $now - $t < RATE_WINDOW));
    $recent[] = $now;
    $hits[$key] = $recent;
    foreach ($hits as $k => $list) {
        if (!$list || $now - end($list) > RATE_WINDOW) {
            unset($hits[$k]);
        }
    }
    store_write('rate', $hits);
    return count($recent) > RATE_MAX;
}

session_set_cookie_params([
    'lifetime' => SESSION_SECONDS,
    'path' => '/',
    'httponly' => true,
    'samesite' => 'Lax',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);
session_name('al_session');
session_start();

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$action = preg_replace('/\.php$/', '', basename((string) parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH)));
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($action === 'me') {
    if ($method !== 'GET') {
        fail('Use GET.', 405);
    }
    foreach (store_read('users') as $u) {
        if (($u['id'] ?? null) === ($_SESSION['uid'] ?? false)) {
            succeed(['user' => ['id' => $u['id'], 'name' => $u['name'], 'email' => $u['email'], 'createdAt' => $u['createdAt']]]);
        }
    }
    fail('Not signed in.', 401);
}

if (!in_array($action, ['signup', 'login', 'logout', 'forgot', 'reset'], true)) {
    fail('Not found.', 404);
}
if ($method !== 'POST') {
    fail('Use POST.', 405);
}
if (!empty($_SERVER['HTTP_ORIGIN'])) {
    $origin = parse_url($_SERVER['HTTP_ORIGIN']);
    $host = ($origin['host'] ?? '') . (isset($origin['port']) ? ':' . $origin['port'] : '');
    if ($host !== ($_SERVER['HTTP_HOST'] ?? '')) {
        fail('Cross-site request blocked.', 403);
    }
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') === false) {
    fail('Send a JSON body.', 415);
}
$body = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($body)) {
    fail('Send a JSON body.', 415);
}
if ($action !== 'logout' && rate_limited($action)) {
    fail('Too many attempts. Try again in a few minutes.', 429);
}

switch ($action) {
    case 'signup':
        $name = clean($body['name'] ?? '', 80);
        $email = strtolower(clean($body['email'] ?? '', 254));
        $password = (string) ($body['password'] ?? '');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            fail('Enter a valid email address.');
        }
        if ($problem = password_problem($password)) {
            fail($problem);
        }
        $users = store_read('users');
        foreach ($users as $u) {
            if ($u['email'] === $email) {
                fail('An account with that email already exists.', 409);
            }
        }
        $user = [
            'id' => bin2hex(random_bytes(16)),
            'name' => $name !== '' ? $name : explode('@', $email)[0],
            'email' => $email,
            'hash' => password_hash($password, PASSWORD_DEFAULT),
            'createdAt' => gmdate('c'),
        ];
        $users[] = $user;
        store_write('users', $users);
        session_regenerate_id(true);
        $_SESSION['uid'] = $user['id'];
        succeed(['redirect' => '/'], 201);

    case 'login':
        $email = strtolower(clean($body['email'] ?? '', 254));
        $password = (string) ($body['password'] ?? '');
        $found = null;
        foreach (store_read('users') as $u) {
            if ($u['email'] === $email) {
                $found = $u;
            }
        }
        // Verify against a dummy hash for unknown emails so response time reveals nothing.
        $hash = $found['hash'] ?? '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG';
        if (!password_verify($password, $hash) || !$found) {
            fail('Incorrect email or password.', 401);
        }
        session_regenerate_id(true);
        $_SESSION['uid'] = $found['id'];
        succeed(['redirect' => '/']);

    case 'logout':
        $_SESSION = [];
        $params = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => $params['path'], 'httponly' => true, 'samesite' => 'Lax']);
        session_destroy();
        succeed(['redirect' => '/login']);

    case 'forgot':
        $email = strtolower(clean($body['email'] ?? '', 254));
        foreach (store_read('users') as $u) {
            if ($u['email'] === $email) {
                $token = bin2hex(random_bytes(32));
                $resets = array_values(array_filter(store_read('resets'), fn ($r) => $r['exp'] > time()));
                $resets[] = ['uid' => $u['id'], 'hash' => hash('sha256', $token), 'exp' => time() + RESET_SECONDS];
                store_write('resets', $resets);
                // Send this link with your mail provider. It is logged so you can try the flow locally.
                error_log("[auth] Password reset link for $email: /reset-password?token=$token");
            }
        }
        succeed(['message' => 'If that email has an account, a reset link is on its way.']);

    case 'reset':
        $token = (string) ($body['token'] ?? '');
        $password = (string) ($body['password'] ?? '');
        if ($problem = password_problem($password)) {
            fail($problem);
        }
        $resets = store_read('resets');
        $users = store_read('users');
        foreach ($resets as $i => $r) {
            if (hash_equals($r['hash'], hash('sha256', $token)) && $r['exp'] > time()) {
                foreach ($users as $j => $u) {
                    if ($u['id'] === $r['uid']) {
                        $users[$j]['hash'] = password_hash($password, PASSWORD_DEFAULT);
                        store_write('users', $users);
                        unset($resets[$i]);
                        store_write('resets', array_values($resets));
                        succeed(['redirect' => '/login', 'message' => 'Password updated. You can sign in now.']);
                    }
                }
            }
        }
        fail('This reset link is invalid or has expired.');
}
