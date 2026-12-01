// GitHub Pages has no SPA rewrites. Copy the app shell to every known route
// (so direct links return 200), keep 404.html as the fallback for anything
// else, and disable Jekyll so files are served as-is.
import { copyFileSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const products = JSON.parse(readFileSync('src/data/products.json', 'utf8')).filter(p => p.active === true);
const routes = ['products', 'how-it-works', 'faq', 'contact', ...products.map(p => `products/${p.slug}`)];
for (const route of routes) { mkdirSync(`dist/${route}`, { recursive: true }); copyFileSync('dist/index.html', `dist/${route}/index.html`); }
copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
if (process.env.CNAME) writeFileSync('dist/CNAME', process.env.CNAME + '\n');
console.log(`  Pages: ${routes.length} route shells, 404.html, .nojekyll${process.env.CNAME ? ', CNAME' : ''}`);
