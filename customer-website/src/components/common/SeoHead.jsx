import { useEffect } from 'react';
import { SITE_BASE_URL } from '../../utils/schema';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({
  title,
  description,
  keywords,
  canonicalPath = '/',
  ogImage = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  ogType = 'website',
  robots = 'index, follow',
  schemas = [],
}) {
  const fullUrl = canonicalPath.startsWith('http')
    ? canonicalPath
    : `${SITE_BASE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    upsertMeta('name', 'description', description);
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', fullUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', 'MNL GROUP');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'og:image', ogImage);

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    // Replace JSON-LD scripts cleanly per route
    const existingSchemas = document.head.querySelectorAll('script[data-mnl-schema="true"]');
    existingSchemas.forEach((node) => node.remove());

    const validSchemas = (schemas || []).filter(Boolean);
    validSchemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-mnl-schema', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, keywords, fullUrl, ogImage, ogType, robots, JSON.stringify(schemas)]);

  return null;
}
