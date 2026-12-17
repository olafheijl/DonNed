import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import { newsDisplay, publishedArticles } from '../content/newsNl';
import SectionParagraphs from '../components/SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import SectionStack from '../components/SectionStack';
import PartnerCarousel from '../components/PartnerCarousel';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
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
      <PageSection title={homepageNl.implementation.title}>
        <SectionParagraphs paragraphs={homepageNl.implementation.paragraphs} />
        <div className="actions">
          <Button href={siteUrl('/ai-in-uw-praktijk/')}>Bekijk het stappenplan</Button>
          <a className="text-link" href={siteUrl('/contact/?onderwerp=praktijk')}>Bespreek uw werkwijze</a>
        </div>
        <ModelPipeline steps={homepageNl.implementation.steps} />
      </PageSection>
      <PageSection title="RetScan" tone="mist" hideTitle>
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
      <PageSection title={homepageNl.science.title} tone="dark">
        <SectionParagraphs paragraphs={homepageNl.science.paragraphs} />
        <div className="actions">
          <Button variant="secondary" href={siteUrl('/onderzoek-validatie/#retscan-validatie')}>
            Bekijk het onderzoek
          </Button>
          <Button variant="secondary" href={siteUrl('/ai-technologie/')}>
            {ui.technology}
          </Button>
        </div>
      </PageSection>
      <PageSection title={homepageNl.impact.title} tone="mist" label="Maatschappelijke impact">
        <SectionParagraphs paragraphs={homepageNl.impact.paragraphs} />
        <a className="text-link" href={siteUrl('/over-donned/#maatschappelijke-impact')}>
          Hoe meet u het effect op wachttijden, werkdruk en kosten?
        </a>
      </PageSection>
      <PageSection title={sections.news}>
        <ArticlePreviewGrid items={publishedArticles.slice(0, newsDisplay.homepageLimit)} />
        <div className="actions">
          <Button href={siteUrl('/nieuws-inzichten/')}>
            Bekijk nieuws & inzichten
          </Button>
          <Button variant="petrol" href={siteUrl('/samenwerkingen/#nog')}>
            DonNed en het NOG
          </Button>
        </div>
      </PageSection>
      <ContactCallout {...homepageNl.contact} />
    </SectionStack>
  );
}
