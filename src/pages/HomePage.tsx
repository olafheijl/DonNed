import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import { newsDisplay, publishedArticles } from '../content/newsNl';
import SectionParagraphs from '../components/SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import SectionStack from '../components/SectionStack';
import PartnerCarousel from '../components/PartnerCarousel';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
import VisualPlaceholder from '../components/VisualPlaceholder';
import ModelPipeline from '../components/ModelPipeline';
import ContactCallout from '../components/ContactCallout';
import BrandLogo from '../components/BrandLogo';
import { ui, sections } from '../content';
import { homepageNl } from '../content/homepageNl';
import ImageComparison from '../components/ImageComparison';

const approachIcons = {
  network: 'M12 8v4M5 16v-4h14v4M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6z',
  steps: 'M2 21h6v-6h6V9h6V3M15 3h5v5',
  detection: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
};

export default function HomePage() {
  return (
    <SectionStack>
      <HomePageHero />
      <section className="partner-strip">
        <div className="shell">
          <header className="strip-heading">
            <h2>{homepageNl.partners.title}</h2>
            <a className="text-link" href={siteUrl('/samenwerkingen/')}>
              Bekijk samenwerkingen <span aria-hidden="true">→</span>
            </a>
          </header>
          <SectionParagraphs paragraphs={homepageNl.partners.paragraphs} />
          <PartnerCarousel partners={homepageNl.partners.items} />
        </div>
      </section>
      <PageSection id="aanpak" title={homepageNl.approach.title} tone="mist">
        <div className="split care-challenge">
          <SectionParagraphs paragraphs={homepageNl.approach.paragraphs} />
          <dl className="care-challenge-points">
            {homepageNl.approach.items.map(({ icon, title, description }) => (
              <div key={icon}>
                <dt>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={approachIcons[icon]} />
                  </svg>
                  {title}
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageSection>
      <PageSection title={homepageNl.science.title} tone="dark">
        <SectionParagraphs paragraphs={homepageNl.science.paragraphs} />
        <dl className="metric-grid">
          {homepageNl.science.outcomes.map(({ group, measure }) => (
            <div key={`${group}-${measure}`}>
              <dt>{group}</dt>
              <dd><strong>{measure}</strong></dd>
            </div>
          ))}
        </dl>
        <Button variant="secondary" href={siteUrl('/onderzoek-validatie/')}>
          {ui.research}
        </Button>
      </PageSection>
      <PageSection title={homepageNl.technology.title} tone="mist">
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie modelarchitectuur]"
            kind="architecture"
          />
          <div>
            <SectionParagraphs paragraphs={homepageNl.technology.paragraphs} />
            <a className="text-link" href={siteUrl('/ai-technologie/')}>
              {ui.technology} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ModelPipeline steps={homepageNl.technology.steps} />
      </PageSection>
      <PageSection title="RetScan" hideTitle>
        <div className="split">
          <div className="retscan-intro">
            <BrandLogo product />
            <h3>{homepageNl.retscan.title}</h3>
            <SectionParagraphs paragraphs={homepageNl.retscan.paragraphs} />
            <Button href={siteUrl('/retscan/')}>
              {ui.discover}
            </Button>
          </div>
          <ImageComparison images={{
                      original: { src: siteUrl('/beelden/foto fundus.png'), width: 916, height: 874 },
                      heatmap: { src: siteUrl('/beelden/foto heatmap.png'), width: 920, height: 862 },
                    }} />
        </div>
      </PageSection>
      <PageSection title={sections.news} tone="mist">
        <ArticlePreviewGrid items={publishedArticles.slice(0, newsDisplay.homepageLimit)} />
        <div className="actions">
          <Button href={siteUrl('/nieuws-inzichten/')}>
            Bekijk nieuws & inzichten
          </Button>
          <Button variant="petrol" href={siteUrl('/onderzoek-validatie/#publicaties')}>
            {ui.publications}
          </Button>
        </div>
      </PageSection>
      <ContactCallout {...homepageNl.contact} />
    </SectionStack>
  );
}
