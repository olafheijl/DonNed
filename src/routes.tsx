import { legalNl } from './content/legalNl';
import { aboutNl } from './content/aboutNl';
import { articlePath, newsNl, publishedArticles, type NewsArticle } from './content/newsNl';
import { collaborationsNl } from './content/collaborationsNl';
import { researchNl } from './content/researchNl';
import { technologyNl } from './content/technologyNl';
import { retScanNl } from './content/retScanNl';
import { homepageNl } from './content/homepageNl';
import type { ComponentType } from 'react';
import AboutDonNedPage from './pages/AboutDonNedPage';
import CollaborationsPage from './pages/CollaborationsPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import { CookiesPage, PrivacyPage } from './pages/LegalPage';
import NewsArticlePage from './pages/NewsArticlePage';
import NewsOverviewPage from './pages/NewsOverviewPage';
import NotFoundPage from './pages/NotFoundPage';
import ResearchPage from './pages/ResearchPage';
import RetScanPage from './pages/RetScanPage';
import TechnologyPage from './pages/TechnologyPage';
import { pages, placeholders } from './content';

type Route = {
  path: string;
  title: string;
  description: string;
  Page: ComponentType;
  article?: NewsArticle;
};

const pageComponents = {
  retscan: RetScanPage,
  'ai-technologie': TechnologyPage,
  'onderzoek-validatie': ResearchPage,
  samenwerkingen: CollaborationsPage,
  'nieuws-inzichten': NewsOverviewPage,
  'over-donned': AboutDonNedPage,
  contact: ContactPage,
  privacyverklaring: PrivacyPage,
  cookiebeleid: CookiesPage,
} satisfies Record<keyof typeof pages, ComponentType>;

export const notFound: Route = {
  path: '/404.html',
  title: 'Pagina niet gevonden',
  description: '[Beschrijving pagina]',
  Page: NotFoundPage,
};

export const routes: Route[] = [
  {
    path: '/',
    title: 'Home',
    description: homepageNl.hero.paragraphs.join(' '),
    Page: HomePage,
  },
  ...(Object.keys(pageComponents) as Array<keyof typeof pages>).map((slug) => ({
    path: `/${slug}/`,
    title: pages[slug].title,
    description: slug === 'retscan' ? retScanNl.hero.paragraphs.join(' ') : slug === 'ai-technologie' ? technologyNl.hero.paragraphs.join(' ') : slug === 'onderzoek-validatie' ? researchNl.hero.paragraphs.join(' ') : slug === 'samenwerkingen' ? collaborationsNl.hero.paragraphs.join(' ') : slug === 'nieuws-inzichten' ? newsNl.hero.paragraphs.join(' ') : slug === 'over-donned' ? aboutNl.hero.paragraphs.join(' ') : slug === 'privacyverklaring' || slug === 'cookiebeleid' ? legalNl[slug].intro : placeholders(pages[slug].intro),
    Page: pageComponents[slug],
  })),
  ...publishedArticles.map((article) => ({
    path: articlePath(article),
    title: article.seo.title,
    description: article.seo.description,
    article,
    Page: () => <NewsArticlePage article={article} />,
  })),
];

export function getRoute(path: string) {
  const normalized = path.endsWith('/') ? path : path + '/';
  return routes.find((route) => route.path === normalized) ?? notFound;
}
