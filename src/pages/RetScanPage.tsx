import BrandLogo from '../components/BrandLogo';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import ImageComparison from '../components/ImageComparison';
import ModelPipeline, { PipelineIcon } from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import { retScanNl as copy, verifiedRetScanEvidence } from '../content/retScanNl';

const clinicalIcons = ['eye', 'validation', 'triage'] as const;

export default function RetScanPage() {
  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        visual={<div className="retscan-hero-logo"><BrandLogo product /></div>}
        actions={<>
          <Button href={siteUrl('/contact/?onderwerp=retscan')}>Neem contact op</Button>
          <Button variant="petrol" href="#werking-retscan">Ontdek hoe RetScan werkt</Button>
        </>}
      />
      <PageSection {...copy.clinical}>
        <div className="split">
          <div>
            <SectionParagraphs paragraphs={copy.clinical.paragraphs} />
            <ul className="retscan-points">
              {copy.clinical.points.map((point, index) => (
                <li key={point}><PipelineIcon name={clinicalIcons[index]} />{point}</li>
              ))}
            </ul>
          </div>
          <img className="retscan-clinical-image" src={siteUrl('/beelden/OD.png')} alt="Fundusfoto met het netvlies, de bloedvaten en de oogzenuw" width={500} height={500} loading="lazy" />
        </div>
      </PageSection>
      <PageSection {...copy.workflow} id="werking-retscan" tone="mist">
        <SectionParagraphs paragraphs={copy.workflow.paragraphs} />
        <ModelPipeline steps={copy.workflow.steps} />
        <h3>Twee mogelijke vervolgstappen na de analyse</h3>
        <dl className="retscan-outcomes">
          {copy.workflow.outcomes.map(({ title, description }, index) => (
            <div className={index === 0 ? 'retscan-outcome-negative' : 'retscan-outcome-review'} key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <p className="retscan-note">
          De vier analysestappen en de twee vervolgroutes hierboven laten zien hoe het beoogde screeningsproces is ingericht. Dit schema beschrijft geen reeds gecertificeerde toepassing.
        </p>
      </PageSection>
      <PageSection {...copy.explainability} tone="dark">
        <div className="split">
          <SectionParagraphs paragraphs={copy.explainability.paragraphs} />
          <ImageComparison images={{
            original: { src: siteUrl('/beelden/foto fundus.png'), width: 916, height: 874 },
            heatmap: { src: siteUrl('/beelden/foto heatmap.png'), width: 920, height: 862 },
          }} />
        </div>
      </PageSection>
      <PageSection {...copy.validation} tone="mist">
        <SectionParagraphs paragraphs={copy.validation.paragraphs} />
        {verifiedRetScanEvidence && (
          <>
            <dl className="metric-grid">
              {verifiedRetScanEvidence.metrics.map(({ label, value, confidenceInterval }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd><strong>{value}</strong>{confidenceInterval}</dd>
                </div>
              ))}
            </dl>
            <p>Bron: <a className="text-link" href={siteUrl(verifiedRetScanEvidence.sourceUrl)}>{verifiedRetScanEvidence.source}</a></p>
          </>
        )}
        <aside className="retscan-validation-note" aria-labelledby="retscan-validation-note-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5m0-8h.01" />
          </svg>
          <div>
            <strong id="retscan-validation-note-title">Voor welk model geldt de validatie?</strong>
            <p>De validatie heeft betrekking op het initiële RetScan-model. De bevindingen gelden niet automatisch voor latere modelversies.</p>
          </div>
        </aside>
        <div className="actions">
          <Button href={siteUrl('/onderzoek-validatie/#retscan-validatie')}>Meer over onderzoek & validatie</Button>
        </div>
      </PageSection>
      <PageSection {...copy.value}>
        <SectionParagraphs paragraphs={copy.value.paragraphs} />
        <dl className="care-challenge-points retscan-value-grid">
          {copy.value.items.map(({ title, description, icon }) => (
            <div key={title}>
              <dt><PipelineIcon name={icon} />{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection {...copy.integration} tone="mist">
        <div className="split">
          <div>
            <SectionParagraphs paragraphs={copy.integration.paragraphs} />
            <Button href={siteUrl('/ai-in-uw-praktijk/')}>Bekijk het stappenplan voor uw praktijk</Button>
          </div>
          <figure className="retscan-integration">
            <ol>
              <li>Zorgapplicatie</li>
              <li>RetScan API</li>
              <li>AI-modellen</li>
            </ol>
            <figcaption>Netvliesbeelden gaan naar RetScan voor analyse. De API stuurt de analyseresultaten terug naar de zorgapplicatie.</figcaption>
          </figure>
        </div>
      </PageSection>
      <PageSection title={copy.faq.title}>
        {copy.faq.items.map(({ title, description }) => (
          <details className="faq" key={title}>
            <summary>{title}</summary>
            <p>{description}</p>
          </details>
        ))}
      </PageSection>
      <ContactCallout
        {...copy.contact}
        actions={<div className="actions">
          <Button href={siteUrl('/contact/?onderwerp=retscan')}>Neem contact op</Button>
          <Button variant="petrol" href={siteUrl('/ai-technologie/')}>Bekijk onze technologie</Button>
        </div>}
      />
    </SectionStack>
  );
}
