import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ROUTE_SEO,
  SITE_NAME,
  buildCanonicalUrl,
  buildPageSchema,
} from '../seo/seoConfig';

function upsertMeta(selector, attributes, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

const SeoHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;

    const meta = ROUTE_SEO[normalizedPath];

    if (!meta) {
      document.title = `Page Not Found | ${SITE_NAME}`;
      upsertMeta(
        'meta[name="description"]',
        { name: 'description' },
        'The page you are looking for could not be found on Qarat Interior Decorator.'
      );
      upsertMeta(
        'meta[name="robots"]',
        { name: 'robots' },
        'noindex, nofollow'
      );
      const canonical = document.head.querySelector('link[rel="canonical"]');
      if (canonical) canonical.remove();
      const ld = document.getElementById('qarat-jsonld');
      if (ld) ld.remove();
      return;
    }

    const canonicalUrl = buildCanonicalUrl(meta.path);

    document.title = meta.title;
    upsertMeta('meta[name="title"]', { name: 'title' }, meta.title);
    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, 'website');
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'en_IN');
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, meta.image);
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, meta.imageAlt);

    // Twitter
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:url"]', { name: 'twitter:url' }, canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, meta.image);
    upsertMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, meta.imageAlt);

    // JSON-LD Structured Data
    const schema = buildPageSchema(meta.path);
    let scriptEl = document.getElementById('qarat-jsonld');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = 'qarat-jsonld';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  }, [pathname]);

  return null;
};

export default SeoHead;
