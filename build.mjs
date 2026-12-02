// Mittioy production build: src/index.html -> dist/index.html
//  - compiles Tailwind (no Play CDN in production) and inlines the CSS
//  - replaces <i data-lucide="..."> with inline SVG (no icon library download)
//  - fills %SITE_URL% (set SITE_URL=https://your-domain before building)
//  - copies src/assets -> dist/assets
// Usage:  SITE_URL=https://mittioy.uz npm run build
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src'), dist = join(root, 'dist');
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

let html = readFileSync(join(src, 'index.html'), 'utf8');

// 1. drop dev-only blocks
html = html.replace(/[ \t]*<!-- build:remove[\s\S]*?<!-- \/build:remove -->\n?/g, '');

// 2. inline icons
const missing = new Set();
html = html.replace(/<i data-lucide="([a-z0-9-]+)"(?: class="([^"]*)")?><\/i>/g, (_, name, cls = '') => {
  const file = join(root, 'node_modules/lucide-static/icons', `${name}.svg`);
  if (!existsSync(file)) { missing.add(name); return _; }
  const svg = readFileSync(file, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/> </g, '><')
    .replace(/class="lucide lucide-[a-z0-9-]+"/, `class="lucide ${cls}" aria-hidden="true" focusable="false"`)
    .replace(/ width="24" height="24"/, '')
    .trim();
  return svg;
});
if (missing.size) throw new Error('Unknown lucide icons: ' + [...missing].join(', '));

// 3. compile Tailwind from the source markup
const css = execFileSync(process.execPath, [
  join(root, 'node_modules/tailwindcss/lib/cli.js'),
  '-c', join(root, 'tailwind.config.js'), '-i', join(src, 'tailwind.css'), '--minify',
], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
html = html.replace('  <style>', `  <style>${css.trim()}</style>\n  <style>`);

// 4. absolute URLs for sharing / SEO
if (SITE_URL) html = html.replaceAll('%SITE_URL%', SITE_URL);
else html = html
  .replace(/^.*(og:url|rel="canonical").*%SITE_URL%.*\n/gm, '')
  .replaceAll('%SITE_URL%/', '')
  .replaceAll('%SITE_URL%', '');

// 5. write dist
if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'index.html'), html);
if (existsSync(join(src, 'assets'))) cpSync(join(src, 'assets'), join(dist, 'assets'), { recursive: true });
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
if (SITE_URL) writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url></urlset>\n`);

console.log(`built dist/index.html  ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB  (css ${(css.length / 1024).toFixed(1)} KB)  site=${SITE_URL || '(relative)'}`);
