import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { notFound, routes } from '../src/routes';
import type { NewsArticle } from '../src/content/newsNl';
import { siteUrl } from '../src/sitePaths';

const template = await readFile('dist/index.html', 'utf8');
const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const origin = process.env.DONNED_SITE_URL || 'https://olafheijl.github.io';
const absolute = (path: string) => new URL(siteUrl(path), origin).href;

function articleMetadata(article: NewsArticle, path: string) {
  const url = absolute(path);
  const image = absolute(article.image.src);
  const properties = {
    'og:type': 'article',
    'og:title': article.seo.title,
    'og:description': article.seo.description,
    'og:url': url,
    'og:image': image,
    'og:image:alt': article.image.alt,
    'og:locale': 'nl_NL',
    'og:site_name': 'DonNed',
  };
  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: url,
    headline: article.title,
    description: article.seo.description,
    image,
    inLanguage: 'nl',
    articleSection: article.category,
    datePublished: article.publishedDate,
    author: article.author ? { '@type': 'Person', name: article.author } : undefined,
    publisher: { '@type': 'Organization', name: 'DonNed' },
    citation: article.sourceUrl ?? article.source,
  }).replaceAll('<', '\\u003c');

  return [
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    ...Object.entries(properties).map(([property, content]) => `<meta property="${property}" content="${escapeHtml(content)}">`),
    `<script type="application/ld+json">${structured}</script>`,
  ].join('\n');
}

for (const route of [...routes, notFound]) {
  const markup = renderToString(<App pathname={route.path} />);
  const html = template
    .replace(
      '<title>DonNed</title>',
      () => `<title>${escapeHtml(route.title)} | DonNed</title>`,
    )
    .replace(
      'content="[Beschrijving pagina]"',
      () => `content="${escapeHtml(route.description)}"`,
    )
    .replace('</head>', () => route.article ? `${articleMetadata(route.article, route.path)}
</head>` : '</head>')
    .replace('<div id="root"></div>', () => `<div id="root" data-route="${escapeHtml(route.path)}">${markup}</div>`);
  const file =
    route === notFound
      ? 'dist/404.html'
      : join('dist', route.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const urls = routes.map(({ path }) => `  <url><loc>${escapeHtml(absolute(path))}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// Keep bookmarked sections and query parameters when moving to the combined page.
for (const section of ['retscan', 'ai-technologie', 'onderzoek-validatie']) {
  const target = siteUrl('/technologie/');
  const directory = join('dist', section);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), `<!doctype html><html lang="nl">
    <meta charset="utf-8"><title>Technologie | DonNed</title>
    <script>location.replace(${JSON.stringify(target)} + location.search + (location.hash || '#${section}'))</script>
    <a href="${escapeHtml(target)}#${section}">Ga naar Technologie</a></html>`);
}
