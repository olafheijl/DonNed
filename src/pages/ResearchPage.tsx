import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import ModelPipeline, { PipelineIcon } from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import { PublicationEntry, ResearchResults } from '../components/ResearchEvidence';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import { researchNl as copy, verifiedPublications, verifiedResearchResults } from '../content/researchNl';

export default function ResearchPage() {
  return (
    <SectionStack>
      <HomePageHero sectionId="onderzoek-validatie"
        {...copy.hero}
        topic=""
        actions={<>
          <Button href="#wetenschappelijke-uitgangspunten">Ontdek ons onderzoek</Button>
          <Button variant="petrol" href="#onderzoeksgebieden">Bekijk onze onderzoeksgebieden</Button>
        </>}
        visual={
          <div className="technology-hero-visual research-hero-visual">
            <img src={siteUrl('/beelden/OD.png')} alt="Fundusfoto van het netvlies" width={500} height={500} />
            <svg viewBox="0 0 300 230" fill="none" aria-hidden="true">
              <path d="M66 79V54h25m118 0h25v25m0 72v25h-25m-118 0H66v-25M104 115h92m-46-46v92" />
              <circle cx="150" cy="115" r="44" />
              <circle cx="150" cy="115" r="6" />
            </svg>
          </div>
        }
      />

      <PageSection title={copy.approach.title} label={copy.approach.label} id="wetenschappelijke-uitgangspunten">
        <SectionParagraphs paragraphs={copy.approach.paragraphs} />
        <dl className="care-challenge-points research-approach">
          {copy.approach.items.map(({ title, description, icon }) => (
            <div key={title}>
              <dt><PipelineIcon name={icon} />{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection title={copy.validation.title} label={copy.validation.label} tone="mist">
        <SectionParagraphs paragraphs={copy.validation.paragraphs} />
        <div className="research-timeline"><ModelPipeline steps={copy.validation.items} timeline /></div>
        <p className="retscan-note">Deze vier stappen beschrijven een algemene wetenschappelijke validatiebenadering. De onderzoeksmethodiek kan per studie verschillen.</p>
      </PageSection>

      <PageSection title={copy.results.title} label={copy.results.label} tone="dark" id="retscan-validatie">
        {!verifiedPublications.length && <span id="publicaties" />}
        <SectionParagraphs paragraphs={copy.results.paragraphs} />
        <h3>Wetenschappelijke uitkomstmaten</h3>
        <dl className="research-outcomes">
          {copy.results.outcomes.map(({ title, description }) => (
            <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
        {verifiedResearchResults && <ResearchResults study={verifiedResearchResults} />}
        <p className="research-model-note">
          <strong>Onderzochte modelversie</strong>
          {verifiedResearchResults
            ? 'De weergegeven onderzoeksresultaten hebben betrekking op het initiële RetScan-model binnen de betreffende validatiestudie. Deze resultaten zijn niet zonder aanvullende validatie van toepassing op latere modelversies.'
            : 'De validatie heeft betrekking op het initiële RetScan-model binnen de betreffende studie. De bevindingen zijn niet zonder aanvullende validatie van toepassing op latere modelversies.'}
        </p>
        <div className="actions"><Button href={siteUrl('/technologie/#retscan')}>Ontdek RetScan</Button></div>
      </PageSection>

      <PageSection title={copy.areas.title} label={copy.areas.label} id="onderzoeksgebieden" tone="mist">
        <span id="projecten" />
        <SectionParagraphs paragraphs={copy.areas.paragraphs} />
        {copy.areas.items.map(({ title, subtitle, status, paragraphs, goal, statusDetail, image, imageAlt, link }) => (
          <article className="split research-area" key={title}>
            <div>
              <p className="meta">{status}</p>
              <h3>{title}</h3>
              <p>{subtitle}</p>
              <SectionParagraphs paragraphs={paragraphs} />
              <h4>Onderzoeksdoel</h4>
              <p>{goal}</p>
              <p>{statusDetail}</p>
              {link && <div className="actions"><Button href={siteUrl(link)}>Meer over RetScan</Button></div>}
            </div>
            <figure>
              <img src={siteUrl(image)} alt={imageAlt} loading="lazy" />
              <figcaption>{imageAlt}</figcaption>
            </figure>
          </article>
        ))}
      </PageSection>

      <PageSection title={copy.future.title} label="Mogelijk toekomstig onderzoek" id="maculadegeneratie">
        <SectionParagraphs paragraphs={copy.future.paragraphs} />
      </PageSection>

      <PageSection title={copy.road.title} label={copy.road.label}>
        <SectionParagraphs paragraphs={copy.road.paragraphs} />
        <div className="research-timeline"><ModelPipeline steps={copy.road.items} timeline /></div>
        <p className="retscan-note">Deze fasen tonen een algemene ontwikkelroute.</p>
      </PageSection>

      <PageSection title={copy.partners.title} label={copy.partners.label} tone="mist">
        <SectionParagraphs paragraphs={copy.partners.paragraphs} />
        <div className="research-partners">
          {copy.partners.items.map(({ title, description, logo }) => (
            <article key={title}>
              {logo && <img src={siteUrl(`/merken/${encodeURIComponent(logo)}`)} alt="" loading="lazy" />}
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="actions"><Button href={siteUrl('/samenwerkingen/')}>Meer over onze samenwerkingen</Button></div>
      </PageSection>

      <PageSection title="ZonMw-consortium" id="zonmw-consortium" label="Voorbeeldtekst · aanpassen vóór publicatie">
        <p>Een mogelijke onderzoeksvraag voor een consortium is hoe regionale zorgpartners AI bij oogscreening kunnen inzetten en wat dit betekent voor de werkdruk en de tijd tot een uitslag.</p>
        <p><strong>Redactie:</strong> Vul de officiële projectnaam, het onderzoeksdoel, de partners, de rol van DonNed en de link naar ZonMw in. Deelname en financiering zijn nog niet bevestigd.</p>
      </PageSection>

      {verifiedPublications.length > 0 && (
        <PageSection title={copy.publications.title} label={copy.publications.label} id="publicaties">
          <SectionParagraphs paragraphs={copy.publications.paragraphs} />
          {verifiedPublications.map((publication) => <PublicationEntry key={publication.title} publication={publication} />)}
        </PageSection>
      )}

      <ContactCallout {...copy.contact} actions={<div className="actions">
        <Button href={siteUrl('/contact/?onderwerp=onderzoek')}>Neem contact op</Button>
        <Button variant="petrol" href={siteUrl('/samenwerkingen/')}>Bekijk onze samenwerkingen</Button>
      </div>} />
    </SectionStack>
  );
}
