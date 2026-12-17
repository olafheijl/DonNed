import { fundusImages } from '../content/fundusImages';
import { useState } from 'react';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import PageSection from '../components/PageSection';
import HomePageHero from '../components/HomePageHero';
import SectionStack from '../components/SectionStack';
import { ui } from '../content';
import { articleDate, articlePath, newsCategories, newsDisplay, newsNl as copy, publishedArticles } from '../content/newsNl';

export default function NewsOverviewPage() {
  const [category, setCategory] = useState('');
  const categories = newsCategories.filter((candidate) => publishedArticles.some((article) => article.category === candidate));
  const showFilters = categories.length > 1 && publishedArticles.length >= newsDisplay.filtersFrom;
  const items = publishedArticles
    .filter((article) => !category || article.category === category)
    .slice(0, newsDisplay.overviewLimit);

  const featured = items.find(article => article.featured);
  const otherArticles = items.filter(article => article !== featured);

  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        actions={<Button href="#artikelen">Ontdek onze artikelen</Button>}
        visual={
          <div className="technology-hero-visual news-hero-visual">
            <img src={siteUrl(fundusImages.original.src)} alt="Fundusfoto van het netvlies" width={fundusImages.original.width} height={fundusImages.original.height} />
            <svg viewBox="0 0 300 230" aria-hidden="true">
              <g transform="translate(193 126)">
                <rect width="79" height="82" rx="5" />
                <path d="M15 21h49M15 36h41M15 51h49M15 66h28" />
              </g>
            </svg>
          </div>
        }
      />

      <PageSection id="artikelen" title="Artikelen" tone="mist">
        {showFilters && <>
          <label className="filter">
            {ui.filter}
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">{ui.all}</option>
              {categories.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <p role="status">{items.length === 1 ? '1 artikel weergegeven.' : `${items.length} artikelen weergegeven.`}</p>
        </>}
        {featured && (
          <div className="split news-feature">
            <img src={siteUrl(featured.image.src)} alt={featured.image.alt} />
            <div>
              <p className="meta">Uitgelicht · {featured.category}</p>
              <p className="news-byline">{featured.source ?? articleDate(featured)}</p>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <Button href={siteUrl(articlePath(featured))}>Lees het artikel</Button>
            </div>
          </div>
        )}
        {otherArticles.length > 0 && <ArticlePreviewGrid items={otherArticles} />}
        <div className="actions">
          <Button href={siteUrl('/onderzoek-validatie/')}>Bekijk onderzoek & validatie</Button>
        </div>
      </PageSection>
    </SectionStack>
  );
}
