// GitHub Pages has no SPA rewrites: serve the app shell for unknown paths
// via 404.html, and disable Jekyll so files are served as-is.
import { copyFileSync, writeFileSync, existsSync } from 'node:fs';
copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
if (process.env.CNAME) writeFileSync('dist/CNAME', process.env.CNAME + '\n');
console.log('  Pages: wrote 404.html and .nojekyll' + (existsSync('dist/CNAME') ? ' and CNAME' : ''));
