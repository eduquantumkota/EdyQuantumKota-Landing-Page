export type AppRoute = 'home' | 'franchise' | 'privacy';

const SITE_ORIGIN = 'https://www.quantumkota.com';
const OG_IMAGE_URL =
  'https://lh3.googleusercontent.com/d/1UykyRhRknVxLRI85iJW1AH6kC2h6yU7h';

interface PageSeoConfig {
  title: string;
  description: string;
  canonical: string;
}

const PAGE_SEO: Record<AppRoute, PageSeoConfig> = {
  home: {
    title: 'Coaching Franchise in India | NEET & JEE | EduQuantum Kota',
    description:
      'Start a NEET, JEE & Foundation coaching centre with EduQuantum Kota. Kota faculty, study modules, ERP and academic mentorship for Session 2027–28.',
    canonical: `${SITE_ORIGIN}/`,
  },
  franchise: {
    title: 'NEET & JEE Coaching Franchise Models | EduQuantum Kota',
    description:
      'Compare EduQuantum Kota franchise models for schools and coaching institutes: Brand Centre, School Integrated Program and Associate Partnership.',
    canonical: `${SITE_ORIGIN}/franchise`,
  },
  privacy: {
    title: 'Privacy Policy | EduQuantum Kota',
    description:
      'Read how EduQuantum Kota collects, stores and uses franchise enquiry details, session analytics and ad campaign parameters.',
    canonical: `${SITE_ORIGIN}/privacy`,
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(route: AppRoute): void {
  if (typeof document === 'undefined') return;
  const cfg = PAGE_SEO[route] || PAGE_SEO.home;

  document.title = cfg.title;
  upsertMeta('name', 'description', cfg.description);
  upsertCanonical(cfg.canonical);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', cfg.canonical);
  upsertMeta('property', 'og:title', cfg.title);
  upsertMeta('property', 'og:description', cfg.description);
  upsertMeta('property', 'og:image', OG_IMAGE_URL);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', cfg.title);
  upsertMeta('name', 'twitter:description', cfg.description);
  upsertMeta('name', 'twitter:image', OG_IMAGE_URL);
}
