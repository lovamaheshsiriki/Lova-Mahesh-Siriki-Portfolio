import { useEffect } from 'react';
import { getSeoForPath } from '../data/seo';

function upsertMetaTag(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  const existing = document.head.querySelectorAll('link[rel="canonical"]');
  if (existing.length > 0) {
    existing[0].setAttribute('href', href);
    // Ensure there are never duplicate canonical tags
    for (let i = 1; i < existing.length; i += 1) {
      existing[i].remove();
    }
    return;
  }
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

export default function PageSEO({ path }) {
  useEffect(() => {
    const seo = getSeoForPath(path);

    document.title = seo.title;
    upsertCanonical(seo.canonical);
    upsertMetaTag('name', 'description', seo.description);

    upsertMetaTag('property', 'og:title', seo.ogTitle);
    upsertMetaTag('property', 'og:description', seo.ogDescription);
    upsertMetaTag('property', 'og:url', seo.canonical);

    upsertMetaTag('name', 'twitter:title', seo.ogTitle);
    upsertMetaTag('name', 'twitter:description', seo.ogDescription);
  }, [path]);

  return null;
}
