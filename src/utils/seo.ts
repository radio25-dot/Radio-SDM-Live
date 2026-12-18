import { Article } from '../types';

export const STREAM_URL = 'https://radiomars.ice.infomaniak.ch/radiomars-128.mp3';
export const FALLBACK_STREAM_URL =
  'https://radiomars.ice.infomaniak.ch/radiomars-128.mp3';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function estimateReadTime(paragraphs: string[]): number {
  const words = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

export function formatFrenchDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function formatElapsed(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

function setMetaTag(selector: string, attribute: string, value: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) element.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) element.setAttribute('name', match[1]);
    }
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function updateDocumentSeo(article: Article | null, allArticles: Article[]) {
  const baseTitle = 'Radio Sidi Maârouf – Info & Sport en direct de Casablanca';
  const baseDesc =
    'Écoutez Radio Sidi Maârouf en direct : actualités de Casablanca, sport marocain, Botola Pro, analyses, interviews et articles locaux publiés chaque jour.';
  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://radio-sdm-live-olive.vercel.app/';

  if (article) {
    document.title = `${article.title} | Radio Sidi Maârouf`;
    setMetaTag('meta[name="description"]', 'content', article.seoDescription);
    setMetaTag('meta[property="og:title"]', 'content', article.title);
    setMetaTag('meta[property="og:description"]', 'content', article.seoDescription);
    setMetaTag('meta[property="og:type"]', 'content', 'article');
    setMetaTag('meta[name="keywords"]', 'content', article.keywords.join(', '));

    const schemaId = 'dynamic-article-schema';
    let script = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = schemaId;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.seoDescription,
      articleSection: article.category,
      inLanguage: 'fr',
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      keywords: article.keywords.join(', '),
      author: {
        '@type': 'Person',
        name: article.author,
      },
      publisher: {
        '@type': 'NewsMediaOrganization',
        name: 'Radio Sidi Maârouf',
      },
      mainEntityOfPage: `${origin}?article=${article.slug}`,
    });
  } else {
    document.title = baseTitle;
    setMetaTag('meta[name="description"]', 'content', baseDesc);
    setMetaTag('meta[property="og:title"]', 'content', baseTitle);
    setMetaTag('meta[property="og:description"]', 'content', baseDesc);
    setMetaTag('meta[property="og:type"]', 'content', 'website');

    const dynamicArticleScript = document.getElementById('dynamic-article-schema');
    if (dynamicArticleScript) {
      dynamicArticleScript.remove();
    }
  }

  // Keep canonical link updated
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = article ? `${origin}?article=${article.slug}` : origin;

  // Keep ItemList schema in sync with current articles
  const listId = 'radio-articles-itemlist';
  let listScript = document.getElementById(listId) as HTMLScriptElement | null;
  if (!listScript) {
    listScript = document.createElement('script');
    listScript.type = 'application/ld+json';
    listScript.id = listId;
    document.head.appendChild(listScript);
  }
  listScript.textContent = JSON.stringify(buildSiteJsonLd(allArticles, origin));
}

export function buildSiteJsonLd(articles: Article[], origin: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RadioStation',
        name: 'Radio Sidi Maârouf',
        url: origin,
        inLanguage: 'fr',
        areaServed: {
          '@type': 'City',
          name: 'Casablanca',
        },
        genre: ['Information', 'Sport', 'Actualités locales'],
        audio: {
          '@type': 'AudioObject',
          contentUrl: STREAM_URL,
          encodingFormat: 'audio/mpeg',
          name: 'Flux audio en direct Radio Sidi Maârouf',
        },
      },
      {
        '@type': 'ItemList',
        name: 'Articles Radio Sidi Maârouf',
        itemListElement: articles.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${origin}?article=${item.slug}`,
          name: item.title,
        })),
      },
    ],
  };
}

export function buildSitemapXml(articles: Article[], origin: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];
  const entries = [
    `  <url>\n    <loc>${cleanOrigin}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>hourly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    ...articles.map(
      (article) =>
        `  <url>\n    <loc>${cleanOrigin}/?article=${escapeXml(article.slug)}</loc>\n    <lastmod>${article.publishedAt.split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
