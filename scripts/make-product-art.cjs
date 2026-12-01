// Regenerates public/brands/icons/*.svg and public/brands/covers/*.svg (brand icon tiles + cover pictures).
// Needs (dev only, not in package.json): npm i --no-save simple-icons @lobehub/icons-static-svg @iconify-json/logos @iconify-json/mdi
// Usage: node scripts/make-product-art.cjs public/brands
// Logos: Simple Icons (CC0), Lobe Icons (MIT), Iconify logos (CC0), Material Design Icons (Apache-2.0). Trademarks belong to their owners.
// Generates brand icon tiles and cover pictures for every catalog product.
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const si = require('simple-icons');
const logos = require('@iconify-json/logos/icons.json');
const mdi = require('@iconify-json/mdi/icons.json');
const lobe = n => fs.readFileSync(require.resolve(`@lobehub/icons-static-svg/icons/${n}.svg`), 'utf8');
let uid = 0;
// Returns {inner, vb} : inner svg markup, viewBox string
function fromSvgText(txt, color) {
  const vb = /viewBox="([^"]+)"/.exec(txt)[1];
  let inner = txt.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '');
  const id = 'g' + (uid++);
  inner = inner.replace(/lobe-icons-[A-Za-z0-9_\-]+/g, m => m + id); // unique gradient ids
  const fill = /fill="currentColor"/.test(txt.slice(0, 200)) ? color : null;
  return { inner, vb, fill };
}
function simple(slug, color) { const i = si['si' + slug[0].toUpperCase() + slug.slice(1)]; return { inner: `<path d="${i.path}"/>`, vb: '0 0 24 24', fill: color }; }
function iconify(set, name, color) { const i = set.icons[name]; const w = i.width || set.width || 24, h = i.height || set.height || 24; return { inner: i.body, vb: `0 0 ${w} ${h}`, fill: color }; }
function place(logo, x, y, size) {
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${logo.vb}" preserveAspectRatio="xMidYMid meet"${logo.fill ? ` fill="${logo.fill}" color="${logo.fill}"` : ''}>${logo.inner}</svg>`;
}
const W = '#ffffff';
// id: [title, sub, bg1, bg2, accent, logoFactory, tileBg]
const P = {
  'steam-wallet-us': ['Steam Wallet', 'US · Gift Card', '#0e1a2b', '#1b2838', '#66c0f4', () => simple('steam', W), '#1b2838'],
  'playstation-us': ['PlayStation Store', 'US · Gift Card', '#00246b', '#0070d1', '#5cb8ff', () => simple('playstation', W), '#0070d1'],
  'xbox-us': ['Xbox Gift Card', 'US · Gift Card', '#062e06', '#107c10', '#9bf00b', () => iconify(mdi, 'microsoft-xbox', W), '#107c10'],
  'pubg-mobile-uc': ['PUBG Mobile UC', 'Top-up by Player ID', '#1a1408', '#3d2c06', '#f4b942', () => simple('pubg', '#f4b942'), '#1f1a10'],
  'google-play-us': ['Google Play', 'US · Gift Card', '#062b22', '#01875f', '#5be3b0', () => simple('googleplay', W), '#01875f'],
  'apple-gift-card-us': ['Apple Gift Card', 'US · App Store & iCloud', '#111114', '#3a3a42', '#d7d7e0', () => simple('apple', W), '#1c1c20'],
  'spotify-premium-us': ['Spotify Premium', 'US · Gift Card', '#06140b', '#0f3d22', '#1ed760', () => simple('spotify', '#1ed760'), '#121212'],
  'chatgpt-plus': ['ChatGPT Plus', 'OpenAI', '#05241c', '#0d6e57', '#10a37f', () => fromSvgText(lobe('openai'), W), '#10a37f'],
  'claude-pro': ['Claude Pro', 'Anthropic', '#2a140c', '#7a3b22', '#d97757', () => fromSvgText(lobe('claude'), W), '#d97757'],
  'gemini-pro': ['Google AI Pro', 'Gemini', '#0d1030', '#2a2370', '#8e75ff', () => fromSvgText(lobe('gemini-color')), '#ffffff'],
  'grok-cursor': ['Grok + Cursor', 'The X Subscription', '#050505', '#262626', '#e5e5e5', () => fromSvgText(lobe('grok'), W), '#000000'],
  'replit-core': ['Replit Core', 'Build apps with AI', '#2a1003', '#8a3604', '#f26207', () => fromSvgText(lobe('replit'), W), '#f26207'],
  'lovable-pro': ['Lovable Pro', 'Build apps with AI', '#1a0b24', '#5a1d4a', '#ff6b9a', () => fromSvgText(lobe('lovable-color')), '#ffffff'],
  'bolt-pro': ['Bolt Pro', 'bolt.new', '#060a18', '#16245a', '#4d8bff', () => iconify(logos, 'bolt-icon', W), '#0b1530'],
  'supabase-pro': ['Supabase Pro', 'Postgres backend', '#07170f', '#124a30', '#3ecf8e', () => simple('supabase', '#3ecf8e'), '#1c1c1c'],
  'n8n-starter': ['n8n Cloud Starter', 'Workflow automation', '#2a0a14', '#7a1838', '#ea4b71', () => fromSvgText(lobe('n8n'), W), '#ea4b71'],
  'openart': ['OpenArt', 'AI image & video', '#140a2e', '#3b1f86', '#a78bfa', null, '#6d4af0'],
  'higgsfield': ['Higgsfield AI', 'Cinematic AI video', '#0c0f04', '#2c3a0a', '#dafd55', () => iconify(logos, 'higgsfield-icon'), null],
  'capcut-pro': ['CapCut Pro', 'Video editing', '#060606', '#2a2a2a', '#f5f5f5', () => fromSvgText(lobe('capcut'), '#000000'), '#ffffff'],
  'nordvpn': ['NordVPN', 'Privacy & security', '#06143a', '#1b3f9e', '#4687ff', () => simple('nordvpn', W), '#4687ff'],
  'expressvpn': ['ExpressVPN', 'Fast private VPN', '#2b0a0d', '#8a1c24', '#ff5a63', () => simple('expressvpn', W), '#da3940'],
  'coursera-plus': ['Coursera Plus', 'Unlimited learning', '#041634', '#0a3f95', '#5b9bff', () => simple('coursera', W), '#0056d2'],
};
const esc = s => s.replace(/&/g, '&amp;');
const FONT = `font-family="Segoe UI, Helvetica Neue, Arial, sans-serif"`;
function monogram(t, color) { return { inner: `<text x="12" y="16.2" text-anchor="middle" font-size="11" font-weight="800" ${FONT} fill="${color}">${t}</text>`, vb: '0 0 24 24' }; }
function tile(id, size) {
  const [title, , , , , mk, tileBg] = P[id];
  const logo = mk ? mk() : monogram('OA', W);
  const pad = tileBg ? size * 0.2 : 0;
  const r = size * 0.22;
  return `${tileBg ? `<rect width="${size}" height="${size}" rx="${r}" fill="${tileBg}"/>` : ''}${place(logo, pad, pad, size - pad * 2)}`;
}
fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'covers'), { recursive: true });
for (const id of Object.keys(P)) {
  const [title, sub, b1, b2, acc] = P[id];
  fs.writeFileSync(path.join(OUT, 'icons', id + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">${tile(id, 256)}</svg>\n`);
  const g = 'c' + id.replace(/[^a-z0-9]/g, '');
  const cover = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
<defs>
<linearGradient id="${g}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b2}"/><stop offset="1" stop-color="${b1}"/></linearGradient>
<radialGradient id="${g}glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${acc}" stop-opacity="0.55"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
<pattern id="${g}dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#ffffff" fill-opacity="0.07"/></pattern>
<filter id="${g}sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#000" flood-opacity="0.45"/></filter>
</defs>
<rect width="960" height="600" fill="url(#${g}bg)"/>
<rect width="960" height="600" fill="url(#${g}dots)"/>
<circle cx="480" cy="250" r="330" fill="url(#${g}glow)"/>
<circle cx="480" cy="250" r="200" fill="none" stroke="${acc}" stroke-opacity="0.22" stroke-width="2"/>
<circle cx="480" cy="250" r="260" fill="none" stroke="${acc}" stroke-opacity="0.12" stroke-width="2"/>
<circle cx="830" cy="80" r="140" fill="${acc}" fill-opacity="0.08"/>
<circle cx="110" cy="540" r="170" fill="${acc}" fill-opacity="0.06"/>
<g filter="url(#${g}sh)" transform="translate(385 155)">${tile(id, 190)}</g>
<text x="480" y="452" text-anchor="middle" ${FONT} font-size="46" font-weight="700" fill="#ffffff">${esc(title)}</text>
<text x="480" y="500" text-anchor="middle" ${FONT} font-size="24" font-weight="500" fill="${acc}" fill-opacity="0.95" letter-spacing="1">${esc(sub)}</text>
</svg>\n`;
  fs.writeFileSync(path.join(OUT, 'covers', id + '.svg'), cover);
}
console.log('wrote', Object.keys(P).length);
