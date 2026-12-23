import RetinaArt from '../components/RetinaArt';
import { useState } from 'react';
import { siteUrl } from '../sitePaths';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import PageSection from '../components/PageSection';
import { ui } from '../content';
import { newsCategories, newsDisplay, newsNl as copy, publishedArticles } from '../content/newsNl';

export default function NewsOverviewPage() {
  const [category, setCategory] = useState('');
  const categories = newsCategories.filter((candidate) => publishedArticles.some((article) => article.category === candidate));
  const showFilters = categories.length > 1 && publishedArticles.length >= newsDisplay.filtersFrom;
  const items = publishedArticles
    .filter((article) => !category || article.category === category)
    .slice(0, newsDisplay.overviewLimit);

  return (
    <div className="vision news-overview">
      <section className="vision-intro">
        <div className="shell">
          <div className="vision-copy">
            <h1>{copy.hero.title}</h1>
            {copy.hero.paragraphs.map(text => <p key={text}>{text}</p>)}
            <a className="vision-primary" href="#artikelen">
              Ontdek onze artikelen <span aria-hidden="true">↓</span>
            </a>
          </div>
          <RetinaArt />
        </div>
      </section>
      <div className="vision-sheet">
        <PageSection id="artikelen" title="Artikelen">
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
          <div className="actions">
            <a className="vision-link" href={siteUrl('/technologie/#onderzoek-validatie')}>Bekijk onderzoek & validatie</a>
          </div>
        </PageSection>
      </div>
    </div>
  );
}
