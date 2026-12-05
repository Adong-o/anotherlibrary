<?php
// Router for PHP's built-in server:  php -S localhost:8000 router.php
// On Apache or Nginx use the rules in .htaccess instead.
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if (preg_match('#^/api/auth/[a-z]+/?$#', $path)) {
    require __DIR__ . '/api/auth.php';
    return true;
}
if (preg_match('#^/(storage|partials|api|\.)#', $path)) {
    http_response_code(404);
    echo 'Not found';
    return true;
}
$file = __DIR__ . $path;
if ($path !== '/' && !is_file($file) && is_file($file . '.php')) {
    require $file . '.php';
    return true;
}
return false; // everything else: static files and index.php as usual
