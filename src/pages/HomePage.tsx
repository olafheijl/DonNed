import { fundusImages } from '../content/fundusImages';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import { newsDisplay, publishedArticles } from '../content/newsNl';
import SectionParagraphs from '../components/SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import SectionStack from '../components/SectionStack';
import PartnerCarousel from '../components/PartnerCarousel';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
import ContactCallout from '../components/ContactCallout';
import BrandLogo from '../components/BrandLogo';
import { ui, sections } from '../content';
import { homepageNl } from '../content/homepageNl';
import ImageComparison from '../components/ImageComparison';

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
          <PartnerCarousel partners={homepageNl.partners.items} />
        </div>
      </section>
      <PageSection id="aanpak" title="RetScan" tone="mist" hideTitle>
        <div className="split">
          <div className="retscan-intro">
            <BrandLogo product />
            <h3>{homepageNl.retscan.title}</h3>
            <SectionParagraphs paragraphs={homepageNl.retscan.paragraphs} />
            <div className="actions">
              <Button href={siteUrl('/retscan/')}>{ui.discover}</Button>
              <a className="text-link" href={siteUrl('/ai-technologie/')}>Hoe werkt de AI?</a>
            </div>
          </div>
          <ImageComparison images={fundusImages} />
        </div>
      </PageSection>
      <PageSection title={sections.news}>
        <ArticlePreviewGrid items={publishedArticles.slice(0, newsDisplay.homepageLimit)} />
        <div className="actions">
          <Button href={siteUrl('/nieuws-inzichten/')}>
            Bekijk nieuws & inzichten
          </Button>
        </div>
      </PageSection>
      <ContactCallout {...homepageNl.contact} />
    </SectionStack>
  );
}
