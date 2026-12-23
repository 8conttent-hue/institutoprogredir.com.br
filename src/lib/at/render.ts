import type { Post } from '../posts';
import siteConfig from '../../data/siteConfig.json';
import home from '../../data/home.json';

export const SITE = siteConfig.name;
export const URL_BASE = siteConfig.url;

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const fill = (tpl: string, vars: Record<string, string>) =>
  tpl.replace(/%%([A-Z0-9_]+)%%/g, (_m, k) => (k in vars ? vars[k] : ''));

export const dateBR = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' });

export const readMin = (html: string) => {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
};

export const FALLBACK_THUMB = '/cms/blog-thumbnail.webp';
export const FALLBACK_BANNER = '/cms/blog-banner-image.webp';

export const postUrl = (p: Pick<Post, 'slug'>) => '/' + p.slug.replace(/^\/+/, '');

export function card(p: Post) {
  const href = esc(postUrl(p));
  const t = esc(p.title);
  return `<div class="blog-collection-item w-dyn-item" role="listitem"><div class="blog-singel-card"><div class="blog-card-image-block"><a class="blog-card-image-link w-inline-block" href="${href}"><img alt="${t}" class="blog-card-image" loading="lazy" src="${esc(p.featured_image || FALLBACK_THUMB)}"/></a></div><div class="blog-card-details-block"><div class="blog-card-details-top"><div class="blog-date-text">${esc(dateBR(p.published_at))}</div></div><div class="blog-card-title-block"><a class="blog-card-title-link w-inline-block" href="${href}"><h3 class="blog-card-title">${t}</h3></a></div></div></div></div>`;
}

/** CARDS (lista desktop) + MCARD0..N (lista mobile, 1 card por lista) */
export function cardVars(posts: Post[], mobileSlots: number): Record<string, string> {
  const v: Record<string, string> = { CARDS: posts.map(card).join('\n') };
  for (let i = 0; i < mobileSlots; i++) v[`MCARD${i}`] = posts[i] ? card(posts[i]) : '';
  return v;
}

export function commonVars(): Record<string, string> {
  return {
    EMAIL: esc(siteConfig.email),
    YEAR: String(new Date().getFullYear()),
    FOOT_TAG: esc(home.hero.subtitle),
  };
}

export const fullTitle = (title: string) => (title.toLowerCase().includes(SITE.toLowerCase()) ? title : `${title} | ${SITE}`);
const abs = (u: string) => (/^https?:\/\//.test(u) ? u : URL_BASE + (u.startsWith('/') ? u : '/' + u));

export function seoVars(o: { title: string; desc: string; path: string; image?: string; imageAlt?: string; type?: 'website' | 'article'; published?: string; author?: string }) {
  const canon = URL_BASE + (o.path === '/' ? '' : o.path);
  const image = abs(o.image || '/images/og.jpg');
  const alt = o.imageAlt || o.title;
  const extra = `<meta content="${esc(image)}" property="og:image:secure_url"/><meta content="${esc(alt)}" property="og:image:alt"/>` + (o.image ? '' : '<meta content="image/jpeg" property="og:image:type"/><meta content="1200" property="og:image:width"/><meta content="630" property="og:image:height"/>');
  const ft = fullTitle(o.title);
  const ld =
    o.type === 'article'
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: o.title,
          description: o.desc,
          image: [image],
          url: canon,
          datePublished: o.published,
          author: { '@type': 'Person', name: o.author || 'Equipe Editorial' },
          publisher: { '@type': 'Organization', name: SITE, url: URL_BASE },
        }
      : { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: URL_BASE, description: o.desc };
  return {
    TITLE: esc(ft),
    DESC: esc(o.desc),
    CANON: esc(canon),
    OGIMG: esc(image),
    OGALT: esc(alt),
    OGEXTRA: extra,
    OGTYPE: o.type === 'article' ? 'article' : 'website',
    JSONLD: JSON.stringify(ld).replace(/</g, '\\u003c'),
  };
}

export const html = (body: string, status = 200) =>
  new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

export const splitStat = (v: string) => {
  const m = String(v).match(/^([\d.,]+)(.*)$/);
  return m ? { n: m[1], s: m[2] } : { n: String(v), s: '' };
};
