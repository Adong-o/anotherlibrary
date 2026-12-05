// Packs every Lucide icon (ISC) with its search tags into assets/icons-data.js, loaded lazily by the /icons page.
// A classic script that sets window.__ALIB_ICONS, so it also works when index.html is opened from disk (file://).
//   node tools/icons-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = path.join(root, 'node_modules/lucide-static');
if (!fs.existsSync(path.join(pkgDir, 'icon-nodes.json'))) { console.warn('[icons-data] lucide-static is not installed; skipping'); process.exit(0); }
const nodes = JSON.parse(fs.readFileSync(path.join(pkgDir, 'icon-nodes.json'), 'utf8'));
const tags = JSON.parse(fs.readFileSync(path.join(pkgDir, 'tags.json'), 'utf8'));
const version = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8')).version;

// Lucide does not ship categories in this package, so they are derived from each icon's name and tags.
const CATS = [
  ['arrows', 'Arrows', 'arrow arrows chevron chevrons corner direction move undo redo rotate refresh repeat shuffle trending swap flip return forward back next previous'],
  ['communication', 'Communication', 'mail email message messages chat phone call send inbox megaphone bell notification voicemail rss share comment reply at'],
  ['files', 'Files and folders', 'file files folder folders archive document clipboard paperclip save download upload book notebook sticky attachment copy paste'],
  ['text', 'Text and editing', 'text type font bold italic underline align heading list quote pilcrow strikethrough indent case spell letter paragraph editor format'],
  ['design', 'Design and layout', 'layout grid panel sidebar columns rows brush palette pen paint crop frame ruler layers scale resize shapes component blend pipette swatch design drawing'],
  ['devices', 'Devices and hardware', 'smartphone tablet laptop monitor computer tv watch keyboard mouse printer speaker headphones webcam usb server cpu drive database battery plug wifi bluetooth cast router device'],
  ['media', 'Media and audio', 'play pause stop skip volume music video film image camera mic radio podcast clapperboard disc audio photo gallery aperture record'],
  ['commerce', 'Commerce and finance', 'shopping cart store credit card wallet dollar euro pound coin banknote receipt tag percent piggy bank landmark calculator package gift barcode money price sale finance payment'],
  ['people', 'People and faces', 'user users person contact account baby smile frown meh laugh angry hand handshake face id'],
  ['security', 'Security and privacy', 'lock unlock shield key fingerprint eye scan siren ban secure password privacy safe verified'],
  ['charts', 'Charts and data', 'chart graph bar pie activity gauge sigma table funnel filter kanban goal presentation analytics statistics data'],
  ['code', 'Code and development', 'code terminal git brackets braces bug binary command webhook workflow container cloud regex variable function puzzle blocks programming developer branch merge'],
  ['maps', 'Maps and travel', 'map pin compass navigation route globe locate signpost milestone flag earth location luggage tent mountain passport'],
  ['nature', 'Nature and weather', 'sun moon cloud rain snow wind storm thermometer umbrella leaf tree flower sprout mountain waves droplet flame fire bird fish rabbit cat dog paw feather turtle squirrel snail shell weather animal plant'],
  ['food', 'Food and drink', 'utensils coffee pizza cake apple beer wine soup sandwich egg cookie ice cream salad milk beef carrot cherry banana grape citrus croissant donut popcorn candy cup bottle chef glass hamburger drumstick food drink'],
  ['transport', 'Transport', 'car bus bike train plane ship truck rocket tram sailboat ambulance fuel parking traffic helicopter scooter tractor van transport vehicle'],
  ['buildings', 'Buildings and home', 'building home house hotel hospital school church castle factory warehouse store stadium door fence bed sofa lamp toilet shower bath armchair brick furniture'],
  ['health', 'Health and science', 'heart pulse stethoscope pill syringe bandage brain bone dna microscope thermometer cross tooth ear dumbbell flask test tube atom beaker telescope orbit medical health science'],
  ['time', 'Time and calendar', 'clock calendar timer hourglass alarm watch history stopwatch sunrise sunset schedule date time'],
  ['tools', 'Tools and settings', 'wrench hammer screwdriver drill saw axe pickaxe roller shovel nut bolt cog settings sliders toolbox lightbulb wand scissors knife tool construction'],
  ['gaming', 'Gaming and sports', 'gamepad dices dice trophy medal football basketball volleyball tennis golf swords sword chess ghost joystick target crown award game sport'],
  ['shapes', 'Shapes and symbols', 'circle square triangle hexagon pentagon octagon diamond star plus minus check slash equal divide infinity hash asterisk shape rectangle dot ellipsis symbol math'],
  ['ui', 'Interface', 'menu toggle slider search filter more grip expand shrink maximize minimize zoom log power bookmark trash edit info help badge loader scroll cursor pointer interface'],
].map(([id, label, words]) => ({ id, label, words: new Set(words.split(' ')) }));

const stem = (w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const attr = (a) => Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ');
const names = Object.keys(nodes).sort();
const counts = new Array(CATS.length).fill(0);
const icons = names.map((name) => {
  const markup = nodes[name].map(([t, a]) => `<${t} ${attr(a)}/>`).join('');
  const tagList = [...new Set((tags[name] || []).flatMap((t) => String(t).toLowerCase().split(/\s+/)))].filter((w) => w && !name.split('-').includes(w)).slice(0, 14);
  const toks = new Set([...name.split('-'), ...tagList].flatMap((w) => [w, stem(w)]));
  let mask = 0;
  CATS.forEach((c, i) => { if ([...toks].some((w) => c.words.has(w))) { mask |= 1 << i; counts[i]++; } });
  return [name, markup, tagList.join(' '), mask];
});

const data = { version, license: 'ISC', source: 'https://lucide.dev', cats: CATS.map((c, i) => [c.id, c.label, counts[i]]), icons };
const out = path.join(root, 'assets/icons-data.js');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `/* Lucide ${version} (ISC license, https://lucide.dev). Generated by tools/icons-data.mjs. Do not edit. */\nwindow.__ALIB_ICONS=${JSON.stringify(data)};\n`);
console.log(`[icons-data] ${icons.length} icons, ${CATS.length} categories, ${(fs.statSync(out).size / 1024).toFixed(0)} KB -> assets/icons-data.js`);
