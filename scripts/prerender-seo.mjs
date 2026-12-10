import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { routeSeoConfig } from '../src/data/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectRouteSeo(html, seo) {
  let output = html;

  output = output.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );

  output = output.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );

  output = output.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`
  );

  output = output.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />`
  );

  output = output.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />`
  );

  output = output.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`
  );

  output = output.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.ogTitle)}" />`
  );

  output = output.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.ogDescription)}" />`
  );

  const noscriptBlock = `    <noscript><main style="padding:2rem;max-width:760px;margin:0 auto;font-family:system-ui,sans-serif;color:#f5f6f8;"><h1>${escapeHtml(seo.noscriptTitle)}</h1><p>${escapeHtml(seo.noscriptBody)}</p></main></noscript>\n  </body>`;
  output = output.replace(/<\/body>/i, noscriptBlock);

  return output;
}

for (const [routePath, seo] of Object.entries(routeSeoConfig)) {
  const htmlForRoute = injectRouteSeo(baseHtml, seo);

  if (routePath === '/') {
    fs.writeFileSync(templatePath, htmlForRoute, 'utf8');
  } else {
    const slug = routePath.replace(/^\/+/, '');
    const routeDir = path.join(distDir, slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), htmlForRoute, 'utf8');
  }
}

console.log(
  `Prerendered SEO metadata for ${Object.keys(routeSeoConfig).length} routes.`
);
