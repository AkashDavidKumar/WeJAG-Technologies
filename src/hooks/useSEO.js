import { useEffect } from 'react';

const SITE_URL = 'https://www.wejagtech.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/logo.jpeg`;

function setMetaTag(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({ title, description, path = '/', exactTitle = false, noindex = false }) {
  useEffect(() => {
    const fullTitle = exactTitle
      ? title
      : title
        ? `${title} | WeJAG Technologies`
        : 'WeJAG Technologies | Web Development, Mobile Apps & Digital Solutions';
    const desc =
      description ||
      'WeJAG Technologies is an emerging technology company delivering innovative web development, mobile application development and digital solutions to help businesses grow through technology.';
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
    const robotsDirective = noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

    document.title = fullTitle;
    setMetaTag('name', 'description', desc);
    setMetaTag('name', 'robots', robotsDirective);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', DEFAULT_IMAGE);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', desc);
    setMetaTag('name', 'twitter:image', DEFAULT_IMAGE);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path, exactTitle, noindex]);
}
