import { useState } from 'react';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import PageSection from '../components/PageSection';
import HomePageHero from '../components/HomePageHero';
import { PipelineIcon } from '../components/ModelPipeline';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import { ui } from '../content';
import { articlePath, newsCategories, newsDisplay, newsNl as copy, publishedArticles } from '../content/newsNl';

export default function NewsOverviewPage() {
  const [category, setCategory] = useState('');
  const featured = publishedArticles.find((article) => article.featured);
  const vision = publishedArticles.find(({ id }) => id === 'oogzorgvisie-2020-03');
  const categories = newsCategories.filter((candidate) => publishedArticles.some((article) => article.category === candidate));
  const showFilters = categories.length > 1 && publishedArticles.length >= newsDisplay.filtersFrom;
  const items = publishedArticles
    .filter((article) => !category || article.category === category)
    .slice(0, newsDisplay.overviewLimit);

  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        actions={<Button href="#artikelen">Ontdek onze artikelen</Button>}
        visual={
          <div className="technology-hero-visual news-hero-visual">
            <img src={siteUrl('/beelden/origineel fundus.png')} alt="Fundusfoto van het netvlies" width={916} height={874} />
            <svg viewBox="0 0 300 230" aria-hidden="true">
              <g transform="translate(193 126)">
                <rect width="79" height="82" rx="5" />
                <path d="M15 21h49M15 36h41M15 51h49M15 66h28" />
              </g>
            </svg>
          </div>
        }
      />

      {featured && (
        <PageSection title="Uitgelicht artikel" tone="mist">
          <div className="split news-feature">
            <img src={siteUrl(featured.image.src)} alt={featured.image.alt} />
            <div>
              <p className="meta">{featured.category}</p>
              <p className="news-byline">{featured.source}</p>
              <h3>{featured.title}</h3>
              <SectionParagraphs paragraphs={featured.sections.flatMap(({ paragraphs }) => paragraphs)} />
              <Button href={siteUrl(articlePath(featured))}>Lees het artikel</Button>
            </div>
          </div>
        </PageSection>
      )}

      <PageSection id="artikelen" label="NIEUWS EN KENNISDELING" title={copy.overview.title}>
        <SectionParagraphs paragraphs={copy.overview.paragraphs} />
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
        <ArticlePreviewGrid items={items} />
      </PageSection>

      <PageSection title={copy.vision.title} label="ONZE VISIE" tone="dark">
        <SectionParagraphs paragraphs={copy.vision.paragraphs} />
        {vision && <>
          <p>Bron: <cite>{vision.source}</cite></p>
          <div className="actions"><Button href={siteUrl(articlePath(vision))}>Lees meer over deze visie</Button></div>
        </>}
      </PageSection>

      <PageSection title={copy.research.title} label="MEER WETEN OVER ONS ONDERZOEK?" tone="mist">
        <div className="news-research">
          <PipelineIcon name="research" />
          <SectionParagraphs paragraphs={copy.research.paragraphs} />
        </div>
        <Button href={siteUrl('/onderzoek-validatie/')}>Bekijk onderzoek & validatie</Button>
      </PageSection>

      <ContactCallout {...copy.contact} actions={<div className="actions">
        <Button href={siteUrl('/contact/')}>Neem contact op</Button>
        <Button variant="petrol" href={siteUrl('/over-donned/')}>Over DonNed</Button>
      </div>} />
    </SectionStack>
  );
}
