import TechnologyOverview from './pages/TechnologyOverview';
import { audiences } from './content/practiceNl';
import PracticePage from './pages/PracticePage';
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
import { pages } from './content';

type Route = {
  path: string;
  title: string;
  description: string;
  Page: ComponentType;
  article?: NewsArticle;
};

const pageComponents = {
  technologie: TechnologyOverview,
  'ai-in-uw-praktijk': PracticePage,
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

const pageDescriptions = {
  technologie: pages.technologie.intro,
  'ai-in-uw-praktijk': pages['ai-in-uw-praktijk'].intro,
  retscan: retScanNl.hero.paragraphs.join(' '),
  'ai-technologie': technologyNl.hero.paragraphs.join(' '),
  'onderzoek-validatie': researchNl.hero.paragraphs.join(' '),
  samenwerkingen: collaborationsNl.hero.paragraphs.join(' '),
  'nieuws-inzichten': newsNl.hero.paragraphs.join(' '),
  'over-donned': aboutNl.hero.paragraphs.join(' '),
  contact: pages.contact.intro,
  privacyverklaring: legalNl.privacyverklaring.intro,
  cookiebeleid: legalNl.cookiebeleid.intro,
} satisfies Record<keyof typeof pages, string>;

export const notFound: Route = {
  path: '/404.html',
  title: 'Pagina niet gevonden',
  description: 'De gevraagde pagina is niet gevonden. Ga terug naar de homepage van DonNed.',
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
    description: pageDescriptions[slug],
    Page: pageComponents[slug],
  })),
  ...audiences.map(audience => ({
    path: audience.path,
    title: `AI voor ${audience.title.toLowerCase()}`,
    description: audience.intro,
    Page: () => <PracticePage audience={audience} />,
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
