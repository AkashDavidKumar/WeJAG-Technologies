import { useEffect } from 'react';

const SITE_URL = 'https://wejag.com';

function setMetaTag(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | WeJAG Technologies`
      : 'WeJAG Technologies | Turning Ideas Into Digital Reality';
    const desc =
      description ||
      'WeJAG Technologies builds innovative digital solutions including websites, mobile apps, custom software, AI automation, and IT infrastructure.';
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

    document.title = fullTitle;
    setMetaTag('name', 'description', desc);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}
