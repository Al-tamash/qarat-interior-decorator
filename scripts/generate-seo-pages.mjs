import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ALL_ROUTES,
  BUSINESS_INFO,
  LAST_MODIFIED,
  ROUTE_SEO,
  SITE_NAME,
  SITE_URL,
  buildCanonicalUrl,
  buildPageSchema,
} from '../src/seo/seoConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildStaticRootHtml(meta) {
  const breadcrumbsHtml =
    meta.breadcrumbs && meta.breadcrumbs.length > 1
      ? `<nav aria-label="Breadcrumb"><ol>${meta.breadcrumbs
          .map(
            (c) =>
              `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.name)}</a></li>`
          )
          .join('')}</ol></nav>`
      : '';

  const offersList = meta.service?.offers || meta.highlights || [];
  const offersHtml =
    offersList.length > 0
      ? `<section><h2>Key Services &amp; Solutions</h2><ul>${offersList
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul></section>`
      : '';

  const itemListHtml =
    meta.itemList && meta.itemList.length > 0
      ? `<section><h2>Explore Categories</h2><ul>${meta.itemList
          .map(
            (item) =>
              `<li><a href="${escapeHtml(item.path)}">${escapeHtml(item.name)}</a></li>`
          )
          .join('')}</ul></section>`
      : '';

  const faqsHtml =
    meta.faqs && meta.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${meta.faqs
          .map(
            (faq) =>
              `<article><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></article>`
          )
          .join('')}</section>`
      : '';

  return `<div id="root"><header><a href="/">${escapeHtml(SITE_NAME)}</a><nav aria-label="Primary"><a href="/">Home</a> <a href="/interior-work">Interior Work</a> <a href="/material-supply">Material Supply</a> <a href="/projects">Projects</a> <a href="/about">About</a> <a href="/get-quote">Get Quote</a></nav></header><main>${breadcrumbsHtml}<h1>${escapeHtml(meta.h1)}</h1><p>${escapeHtml(meta.summary)}</p>${offersHtml}${itemListHtml}${faqsHtml}</main><footer><p>${escapeHtml(BUSINESS_INFO.name)} — ${escapeHtml(BUSINESS_INFO.address.streetAddress)}, ${escapeHtml(BUSINESS_INFO.address.addressLocality)}, ${escapeHtml(BUSINESS_INFO.address.addressRegion)} ${escapeHtml(BUSINESS_INFO.address.postalCode)}</p><p>Phone: ${escapeHtml(BUSINESS_INFO.telephones.join(' / '))}</p></footer></div>`;
}

function injectHeadMetadata(templateHtml, meta) {
  const canonicalUrl = buildCanonicalUrl(meta.path);
  const schemaJson = JSON.stringify(buildPageSchema(meta.path));

  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`
  );

  const replacements = [
    [
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="title" content="${escapeHtml(meta.title)}" />`,
    ],
    [
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    ],
    [
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    ],
    [
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    ],
    [
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    ],
    [
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    ],
    [
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    ],
    [
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
    ],
    [
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
    ],
    [
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />`,
    ],
    [
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    ],
    [
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    ],
    [
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`,
    ],
    [
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
    ],
    [
      /<script\s+type="application\/ld\+json"\s+id="qarat-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="qarat-jsonld">${schemaJson}</script>`,
    ],
  ];

  for (const [pattern, replacement] of replacements) {
    html = html.replace(pattern, replacement);
  }

  html = html.replace('<div id="root"></div>', buildStaticRootHtml(meta));

  return html;
}

function build404Html(templateHtml) {
  let html = templateHtml;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>Page Not Found | ${escapeHtml(SITE_NAME)}</title>`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="noindex, nofollow" />`
  );
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '');
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="qarat-jsonld">[\s\S]*?<\/script>/i,
    ''
  );
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main style="font-family:system-ui,sans-serif;max-width:560px;margin:120px auto;padding:0 20px;text-align:center"><h1>404 — Page Not Found</h1><p>The page you requested could not be found on ${escapeHtml(SITE_NAME)}.</p><p><a href="/">Return to Home</a></p></main></div>`
  );
  return html;
}

function writeSitemap() {
  const urlsXml = ALL_ROUTES.map((routePath) => {
    const meta = ROUTE_SEO[routePath];
    const loc = buildCanonicalUrl(routePath);
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml, 'utf8');
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing ${indexHtmlPath}. Run "vite build" first.`);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  for (const routePath of ALL_ROUTES) {
    const meta = ROUTE_SEO[routePath];
    const renderedHtml = injectHeadMetadata(templateHtml, meta);

    if (routePath === '/') {
      fs.writeFileSync(indexHtmlPath, renderedHtml, 'utf8');
    } else {
      const targetDir = path.join(DIST_DIR, routePath.replace(/^\//, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
    }
  }

  // Generate true 404.html for Cloudflare Pages (prevents Soft 404s)
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), build404Html(templateHtml), 'utf8');

  // Keep sitemap.xml synced with ROUTE_SEO
  writeSitemap();

  console.log(
    `[SEO] Generated static HTML for ${ALL_ROUTES.length} routes + 404.html + sitemap.xml for ${SITE_URL}`
  );
}

main();
