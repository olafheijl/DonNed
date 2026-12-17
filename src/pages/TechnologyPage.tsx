import { fundusImages } from '../content/fundusImages';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import ModelPipeline, { PipelineIcon } from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import TechnologyArchitecture from '../components/TechnologyArchitecture';
import { technologyNl as copy } from '../content/technologyNl';
import { siteUrl } from '../sitePaths';

const original = siteUrl(fundusImages.original.src);
const heatmap = siteUrl(fundusImages.heatmap.src);

export default function TechnologyPage() {
  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        actions={<>
          <Button href="#technologische-expertise">Ontdek onze technologie</Button>
          <Button variant="petrol" href={siteUrl('/onderzoek-validatie/')}>Onderzoek & validatie</Button>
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

      <PageSection title={copy.expertise.title} label={copy.expertise.label} id="technologische-expertise">
        <SectionParagraphs paragraphs={copy.expertise.paragraphs} />
        <dl className="care-challenge-points technology-expertise">
          {copy.expertise.items.map(({ title, paragraphs, icon }) => (
            <div key={title}>
              <dt><PipelineIcon name={icon} />{title}</dt>
              <dd>{paragraphs[0]}</dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection title={copy.method.title} label={copy.method.label} tone="mist">
        <SectionParagraphs paragraphs={copy.method.paragraphs} />
        <ModelPipeline timeline steps={copy.method.steps.map(({ title, paragraphs, icon }) => ({
          title, icon, description: paragraphs[0],
        }))} />
        <p className="retscan-note">Modelontwikkeling is iteratief. Onderzoeks- en validatieresultaten kunnen aanleiding geven tot een nieuwe ontwikkelronde.</p>
      </PageSection>

      <PageSection title={copy.architecture.title} label={copy.architecture.label} tone="dark">
        <SectionParagraphs paragraphs={copy.architecture.paragraphs} />
        <TechnologyArchitecture />
      </PageSection>

      <PageSection title={copy.explainability.title} label={copy.explainability.label}>
        <SectionParagraphs paragraphs={copy.explainability.paragraphs} />
        <div className="technology-image-series">
          {copy.explainability.items.map(({ title, paragraphs }, index) => (
            <figure key={title} data-section-reveal>
              <div className="technology-image">
                <img src={index === 2 ? heatmap : original} alt={index === 2 ? 'Fundusfoto met heatmap' : 'Originele fundusfoto'} loading="lazy" />
                {index === 1 && <>
                  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
                    <circle cx="66" cy="50" r="13" strokeDasharray="3 2" />
                    <path d="m75 41 13-13h8" />
                  </svg>
                  <span>Illustratieve markering</span>
                </>}
              </div>
              <figcaption><h3>{title}</h3><SectionParagraphs paragraphs={paragraphs} /></figcaption>
            </figure>
          ))}
        </div>
        <p className="retscan-note">De middelste markering is illustratief. Een heatmap geeft aanvullend inzicht en vormt op zichzelf geen bewijs voor de juistheid of de exacte redenering van een model.</p>
      </PageSection>

      <PageSection title={copy.quality.title} label={copy.quality.label} tone="mist">
        <SectionParagraphs paragraphs={copy.quality.paragraphs} />
        <div className="editorial-grid technology-quality">
          {copy.quality.items.map(({ title, paragraphs, icon }) => (
            <article key={title}>
              <PipelineIcon name={icon} />
              <h3>{title}</h3>
              <SectionParagraphs paragraphs={paragraphs} />
            </article>
          ))}
        </div>
        <div className="actions"><Button href={siteUrl('/onderzoek-validatie/')}>Meer over onderzoek & validatie</Button></div>
      </PageSection>

      <PageSection title={copy.integration.title} label={copy.integration.label}>
        <div className="split">
          <div>
            <SectionParagraphs paragraphs={copy.integration.paragraphs} />
            <div className="actions">
              <Button href={siteUrl('/retscan/')}>Ontdek RetScan</Button>
              <Button variant="petrol" href={siteUrl('/onderzoek-validatie/#projecten')}>Bekijk onze onderzoeksgebieden</Button>
            </div>
          </div>
          <figure className="retscan-integration technology-integration" data-section-reveal>
            <ol>
              <li>Zorgapplicatie</li>
              <li>API</li>
              <li>DonNed AI-modellen</li>
            </ol>
            <dl>
              <div><dt>RetScan</dt><dd>Diabetische retinopathie</dd></div>
              <div><dt>Glaucoom</dt><dd>Conceptmodel in onderzoek, nog zonder klinische validatie</dd></div>
              <div><dt>Toekomstige AI-modellen</dt><dd>Onderzoeks- en ontwikkelmogelijkheden</dd></div>
            </dl>
            <figcaption>De zorgapplicatie biedt netvliesbeelden aan via de API en ontvangt via dezelfde route de analyseresultaten.</figcaption>
          </figure>
        </div>
      </PageSection>

      <ContactCallout
        {...copy.contact}
        actions={<div className="actions">
          <Button href={siteUrl('/contact/?onderwerp=praktijk')}>Neem contact op</Button>
          <Button variant="petrol" href={siteUrl('/samenwerkingen/')}>Bekijk onze samenwerkingen</Button>
        </div>}
      />
    </SectionStack>
  );
}
