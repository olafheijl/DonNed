import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import { newsDisplay, publishedArticles } from '../content/newsNl';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import PageSection from '../components/PageSection';
import ContactCallout from '../components/ContactCallout';
import { ui, sections } from '../content';
import { homepageNl } from '../content/homepageNl';

import RetinaArt from '../components/RetinaArt';
import { fundusImages } from '../content/fundusImages';

export default function HomePage() {
  return (
    <div className="vision">
      <section className="vision-intro">
        <div className="shell">
          <div className="vision-copy">
            <h1>Medische AI voor <em>oogzorg.</em></h1>
            <p>DonNed ontwikkelt en onderzoekt AI die zorgverleners helpt om oogziekten vroeg te herkennen op netvliesfoto’s.</p>
            <div className="actions">
              <a className="vision-primary" href="#analyse">Bekijk de analyse <span aria-hidden="true">↓</span></a>
              <a className="vision-link" href={siteUrl('/ai-in-uw-praktijk/')}>Voor zorgverleners</a>
            </div>
          </div>
          <RetinaArt />
        </div>
      </section>
      <div className="vision-sheet">
        <section className="shell vision-partners">
          <a href={siteUrl('/samenwerkingen/')}>Onze partners <span aria-hidden="true">→</span></a>
          <ul className="vision-logos">
            {homepageNl.partners.items.map(({ name, logo }) => (
              <li key={logo}>
                <img src={siteUrl(`/merken/${encodeURIComponent(logo)}`)} alt={name} />
              </li>
            ))}
          </ul>
        </section>
        <section className="shell vision-story">
          <h2>Oogziekten kunnen al ontstaan voordat iemand iets merkt.</h2>
          <div>
            <p>Bij diabetes kunnen kleine bloedvaten in het netvlies beschadigd raken. Op een fundusfoto zijn die veranderingen soms al zichtbaar terwijl iemand nog scherp ziet.</p>
            <p>Steeds meer mensen hebben oogzorg nodig. Samen met oogartsen onderzoeken we hoe AI kan helpen om op tijd te bepalen wie verder onderzoek nodig heeft.</p>
            <a className="vision-link" href={siteUrl('/technologie/#onderzoek-validatie')}>Ons onderzoek</a>
          </div>
        </section>
        <section id="analyse" className="vision-analysis">
          <div className="shell split">
            <div>
              <h2>Waar kijkt de AI naar?</h2>
              <p>RetScan analyseert netvliesfoto’s op tekenen van diabetische retinopathie. Vergelijk de originele foto met de heatmap.</p>
              <p>De kleuren laten zien welke gebieden meewegen in de analyse. Ze geven op zichzelf geen diagnose.</p>
              <div className="actions">
                <a className="vision-link" href={siteUrl('/technologie/#retscan')}>Ontdek RetScan</a>
                <a className="vision-link" href={siteUrl('/technologie/#ai-technologie')}>Hoe de AI werkt</a>
              </div>
            </div>
            <div className="scan-track">
              <figure className="scan-view">
                <div className="scan-images">
                  <img {...fundusImages.original} src={siteUrl(fundusImages.original.src)} alt="Originele fundusfoto" />
                  <img {...fundusImages.heatmap} src={siteUrl(fundusImages.heatmap.src)} alt="Dezelfde fundusfoto met de AI-heatmap" />
                </div>
                <figcaption>Scroll omlaag om de heatmap te zien</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <PageSection title={sections.news} tone="mist">
          <ArticlePreviewGrid items={publishedArticles.slice(0, newsDisplay.homepageLimit)} />
          <div className="actions">
            <Button href={siteUrl('/nieuws-inzichten/')}>
              Bekijk al het nieuws
            </Button>
            <Button variant="petrol" href={siteUrl('/technologie/#publicaties')}>
              {ui.publications}
            </Button>
          </div>
        </PageSection>
        <ContactCallout {...homepageNl.contact} />
      </div>
    </div>
  );
}
