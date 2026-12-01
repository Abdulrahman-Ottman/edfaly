/**
 * عناوين الصفحات ووسوم المشاركة.
 *
 * الموقع صفحة واحدة (SPA)، فالوسوم الثابتة في index.html تخدم معاينة الروابط
 * على مستوى العلامة، وهذا الخطّاف يحدّث العنوان والوصف لكل مسار — ما يهمّ
 * محرّكات البحث التي تنفّذ JavaScript، ويهمّ الزائر الذي يرى عنوان التبويب.
 */

import { useEffect } from 'react';
import { site } from '@/config/site';

const JSONLD_ID = 'route-jsonld';

function setMetaByName(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('name', name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export interface DocumentMeta {
  /** بدون اسم العلامة — نضيفه تلقائياً. اتركه فارغاً للصفحة الرئيسية. */
  title?: string;
  description: string;
  /** المسار فقط: «/products» */
  path: string;
  /** بيانات منظّمة schema.org لهذه الصفحة. */
  jsonLd?: Record<string, unknown>;
}

export function useDocumentMeta({ title, description, path, jsonLd }: DocumentMeta): void {
  useEffect(() => {
    const fullTitle = title
      ? `${title} · ${site.brand.name}`
      : `${site.brand.name} · ${site.brand.tagline}`;
    const url = `${site.url}${path}`;

    document.title = fullTitle;
    setMetaByName('description', description);
    setMetaByProperty('og:title', fullTitle);
    setMetaByProperty('og:description', description);
    setMetaByProperty('og:url', url);
    setCanonical(url);

    const previous = document.getElementById(JSONLD_ID);
    previous?.remove();

    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = JSONLD_ID;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(JSONLD_ID)?.remove();
    };
  }, [title, description, path, jsonLd]);
}
