import RetScanPage from './RetScanPage';
import ResearchPage from './ResearchPage';
import { pages } from '../content';
import { fundusImages } from '../content/fundusImages';
import Button from '../components/Button';
import HomePageHero from '../components/HomePageHero';
import ModelPipeline from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import ImageComparison from '../components/ImageComparison';
import { technologyNl as copy } from '../content/technologyNl';
import { siteUrl } from '../sitePaths';

const original = siteUrl(fundusImages.original.src);


export default function TechnologyPage() {
  return (
    <>
      <header className="shell technology-index">
        <h1>{pages.technologie.title}</h1>
        <p>{pages.technologie.intro}</p>
        <nav className="actions" aria-label="Op deze pagina">
          <a className="text-link" href="#retscan">RetScan</a>
          <a className="text-link" href="#ai-technologie">AI &amp; technologie</a>
          <a className="text-link" href="#onderzoek-validatie">Onderzoek &amp; validatie</a>
        </nav>
      </header>
      <RetScanPage />
      <AiSection />
      <ResearchPage />
    </>
  );
}

function AiSection() {
  return (
    <SectionStack>
      <HomePageHero sectionId="ai-technologie"
        {...copy.hero}
        topic=""
        actions={<>
          <Button href="#technologische-expertise">Bekijk de vier stappen</Button>
          <Button variant="petrol" href={siteUrl('/technologie/#retscan')}>Ontdek RetScan</Button>
        </>}
        visual={
          <div className="technology-hero-visual">
            <img src={original} alt="Fundusfoto van het netvlies" width={fundusImages.original.width} height={fundusImages.original.height} />
            <svg viewBox="0 0 300 230" fill="none" aria-hidden="true">
              <path d="M37 73l58 46 58-62 55 89 56-46M95 119l58 62 55-35M153 57l55 12 56 31" />
              <g>{[[37, 73], [95, 119], [153, 57], [153, 181], [208, 69], [208, 146], [264, 100]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={4} />
              ))}</g>
            </svg>
          </div>
        }
      />

      <PageSection title="Van foto tot vervolgzorg" id="technologische-expertise">
        <ModelPipeline steps={copy.steps} />
      </PageSection>

      <PageSection title="Wat laat de heatmap zien?" tone="mist">
        <div className="split">
          <SectionParagraphs paragraphs={copy.heatmap} />
          <ImageComparison images={fundusImages} />
        </div>
      </PageSection>

      <PageSection title="Hoe is RetScan onderzocht?">
        <SectionParagraphs paragraphs={copy.validation} />
        <div className="actions">
          <Button href={siteUrl('/technologie/#retscan-validatie')}>Bekijk het onderzoek</Button>
        </div>
      </PageSection>

    </SectionStack>
  );
}
