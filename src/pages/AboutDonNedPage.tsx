import type { ComponentProps } from 'react';
import { siteUrl } from '../sitePaths';
import BrandLogo from '../components/BrandLogo';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import { PipelineIcon } from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import TeamGrid from '../components/TeamGrid';
import { aboutNl as copy, teamMembers } from '../content/aboutNl';
import { articlePath, publishedArticles } from '../content/newsNl';

type AboutPoint = {
  title: string;
  paragraphs: readonly string[];
  icon: ComponentProps<typeof PipelineIcon>['name'];
};

const team = teamMembers.filter(({ approved, name, role, expertise, intro, portrait }) =>
  approved && [name, role, expertise, intro, portrait.src, portrait.alt].every((field) => field.trim()),
);
const sightLine = publishedArticles.find(({ id }) => id === 'sightline-2025-03');

function AboutPoints({ items, tone }: { items: readonly AboutPoint[]; tone?: 'mist' }) {
  return (
    <div className={tone ? `about-points about-points--${tone}` : 'about-points'}>
      {items.map(({ title, paragraphs, icon }) => (
        <article key={title} data-section-reveal>
          <PipelineIcon name={icon} />
          <h3>{title}</h3>
          <SectionParagraphs paragraphs={paragraphs} />
        </article>
      ))}
    </div>
  );
}

export default function AboutDonNedPage() {
  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        actions={<>
          <Button href="#wie-zijn-wij">Ontdek ons verhaal</Button>
          {team.length > 0 && <Button variant="petrol" href="#ons-team">Maak kennis met ons team</Button>}
        </>}
        visual={
          <div className="technology-hero-visual">
            <img src={siteUrl('/beelden/Rechts Centraal.png')} alt="Fundusfoto van het netvlies" width={502} height={497} />
          </div>
        }
      />

      <PageSection title={copy.company.title} label={copy.company.label} id="wie-zijn-wij">
        <div className="split">
          <div>
            <SectionParagraphs paragraphs={copy.company.paragraphs} />
            <Button href={siteUrl('/onderzoek-validatie/#retscan-validatie')}>Bekijk de klinische validatie</Button>
          </div>
          <div className="about-company-logo"><BrandLogo /></div>
        </div>
      </PageSection>

      <PageSection title={copy.purpose.title} label={copy.purpose.label} tone="mist">
        <div className="about-purpose">
          {copy.purpose.items.map(({ title, message, paragraphs, icon }) => (
            <article key={title}>
              <PipelineIcon name={icon} />
              <p className="meta">{title}</p>
              <h3>{message}</h3>
              <SectionParagraphs paragraphs={paragraphs} />
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title={copy.story.title} label={copy.story.label} tone="dark">
        <div className="split about-story">
          <figure>
            <img src={siteUrl('/beelden/OD.png')} alt="Fundusfoto uit oogheelkundig onderzoek" width={500} height={500} loading="lazy" />
            <figcaption>Fundusfoto ter illustratie van oogheelkundig onderzoek.</figcaption>
          </figure>
          <div>
            <SectionParagraphs paragraphs={copy.story.paragraphs} />
            <figure className="about-quote">
              <blockquote>{copy.story.quote.text}</blockquote>
              <figcaption>{copy.story.quote.speaker} · <cite>{copy.story.quote.source}</cite></figcaption>
            </figure>
            {sightLine && <div className="actions"><Button href={siteUrl(articlePath(sightLine))}>Lees het verhaal achter RetScan</Button></div>}
          </div>
        </div>
      </PageSection>

      <PageSection title={copy.history.title} label={copy.history.label} tone="mist">
        <SectionParagraphs paragraphs={copy.history.paragraphs} />
        <ol className="about-timeline">
          {copy.history.items.map(({ title, year, yearVerified, paragraphs }, index) => (
            <li key={title} data-section-reveal>
              <details className="faq" open={index === 0 ? true : undefined}>
                <summary>{yearVerified && <time dateTime={String(year)}>{year} · </time>}{title}</summary>
                <SectionParagraphs paragraphs={paragraphs} />
              </details>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title={copy.values.title} label={copy.values.label}>
        <SectionParagraphs paragraphs={copy.values.paragraphs} />
        <AboutPoints items={copy.values.items} tone="mist" />
      </PageSection>

      {team.length > 0 && <PageSection title={copy.team.title} label={copy.team.label} id="ons-team">
        <SectionParagraphs paragraphs={copy.team.paragraphs} />
        <TeamGrid members={team} />
      </PageSection>}

      <PageSection title="Medische adviesraad" id="medische-adviesraad" label="Voorbeeldtekst · aanpassen vóór publicatie">
        <p>Hoe gaat een zorgverlener om met een moeilijk te beoordelen netvliesfoto? Een medische adviesraad kan adviseren over zulke praktijkvragen, de interpretatie van onderzoeksresultaten en veilige vervolgzorg.</p>
        <p><strong>Redactie:</strong> Bevestig de opdracht van de raad en vul de namen, functies en expertise van de leden in.</p>
      </PageSection>

      <PageSection id="maatschappelijke-impact" title={copy.ambition.title} label={copy.ambition.label} tone="mist">
        <SectionParagraphs paragraphs={copy.ambition.paragraphs} />
        <AboutPoints items={copy.ambition.items} />
        <p>Beoordeel deze uitkomsten samen met de kwaliteit van de screening. Ga bijvoorbeeld na hoe vaak een afwijking pas bij een latere controle aan het licht komt.</p>
        <div className="actions">
          <Button href={siteUrl('/onderzoek-validatie/#onderzoeksgebieden')}>Bekijk onze onderzoeksgebieden</Button>
        </div>
      </PageSection>

      <ContactCallout {...copy.contact} actions={<div className="actions">
        <Button href={siteUrl('/contact/?onderwerp=kennismaking')}>Maak kennis met DonNed</Button>
        <Button variant="petrol" href={siteUrl('/samenwerkingen/')}>Bekijk onze samenwerkingen</Button>
      </div>} />
    </SectionStack>
  );
}
