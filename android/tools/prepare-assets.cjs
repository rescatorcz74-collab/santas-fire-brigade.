// Připraví hru pro aplikaci na Android TV:
// vezme index.html (cz) a en/index.html z kořene repozitáře, převede JavaScript
// do starší podoby (ES2017), aby mu rozuměl i starší WebView na TV boxu,
// uloží výsledek do android/app/src/{cz,en}/assets/index.html
// a zkopíruje hudbu (složka music) do android/app/src/main/assets/music.
const fs = require('fs');
const path = require('path');
const esbuild = require(process.env.ESBUILD_PATH || 'esbuild');

const root = path.resolve(__dirname, '..', '..');
const app = path.join(__dirname, '..', 'app', 'src');
const jobs = [
  { from: path.join(root, 'index.html'), to: path.join(app, 'cz', 'assets', 'index.html') },
  { from: path.join(root, 'en', 'index.html'), to: path.join(app, 'en', 'assets', 'index.html') }
];

for (const job of jobs) {
  let html = fs.readFileSync(job.from, 'utf8');
  // v aplikaci leží hudba vedle hry (assets/music), i u anglické verze
  html = html.split('"../music/').join('"music/');
  let count = 0;
  const out = html.replace(/<script>([\s\S]*?)<\/script>/g, (m, code) => {
    const res = esbuild.transformSync(code, { loader: 'js', target: 'es2017', charset: 'utf8' });
    count++;
    return '<script>\n' + res.code + '</script>';
  });
  fs.mkdirSync(path.dirname(job.to), { recursive: true });
  fs.writeFileSync(job.to, out, 'utf8');
  console.log(`${path.relative(root, job.from)} -> ${path.relative(root, job.to)} (${count} skripty)`);
}

const musicFrom = path.join(root, 'music'), musicTo = path.join(app, 'main', 'assets', 'music');
fs.mkdirSync(musicTo, { recursive: true });
for (const f of fs.readdirSync(musicFrom).filter(f => f.endsWith('.mp3'))) {
  fs.copyFileSync(path.join(musicFrom, f), path.join(musicTo, f));
  console.log(`music/${f} -> ${path.relative(root, path.join(musicTo, f))}`);
}
