import { useEffect } from 'react';

export interface SeoMetaOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

const SITE_ORIGIN = 'https://banffcleaning.co.kr';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeoMeta({
  title,
  description,
  path,
  ogImage = `${SITE_ORIGIN}/og-banff.jpg`,
}: SeoMetaOptions) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const fullUrl = cleanPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${cleanPath}`;

    document.title = title;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', ogImage);
  }, [title, description, path, ogImage]);
}
