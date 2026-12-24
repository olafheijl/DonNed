import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import TeamGrid from '../components/TeamGrid';
import { aboutNl as copy, teamMembers } from '../content/aboutNl';
import { articlePath, publishedArticles } from '../content/newsNl';

const team = teamMembers.filter(({ approved, name, role, expertise, intro, portrait }) =>
  approved && [name, role, expertise, intro, portrait.src, portrait.alt].every(field => field.trim()),
);
const sightLine = publishedArticles.find(({ id }) => id === 'sightline-2025-03');

function AboutPoints({ items }: { items: readonly { title: string; paragraphs: readonly string[] }[] }) {
  return (
    <dl className="about-points">
      {items.map(({ title, paragraphs }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd><SectionParagraphs paragraphs={paragraphs} /></dd>
        </div>
      ))}
    </dl>
  );
}

export default function AboutDonNedPage() {
  const { quote } = copy.story;
  return (
    <div className="vision about">
      <section className="vision-intro">
        <div className="shell">
          <div className="vision-copy">
            <h1>Over <em>DonNed</em></h1>
            <figure>
              <blockquote>“{quote.text}”</blockquote>
              <figcaption>{quote.speaker}<br /><cite>{quote.source}</cite></figcaption>
            </figure>
            <div className="actions">
              <a className="vision-primary" href="#wie-zijn-wij">Ontdek ons verhaal ↓</a>
              {team.length > 0 && <a className="vision-link" href="#ons-team">Ons team</a>}
            </div>
          </div>
          {sightLine && <figure className="about-portrait">
            <img src={siteUrl(sightLine.image.src)} alt={sightLine.image.alt} width={1024} height={536} />
            <figcaption>{sightLine.image.caption}</figcaption>
          </figure>}
        </div>
      </section>
      <div className="vision-sheet">
        <section className="shell section about-opening" id="wie-zijn-wij">
          <h2>{copy.company.title}</h2>
          <div>
            <SectionParagraphs paragraphs={copy.company.paragraphs} />
            <a className="vision-link" href={siteUrl('/onderzoek-validatie/#retscan-validatie')}>Bekijk de klinische validatie</a>
          </div>
        </section>
        <section className="shell section about-purpose">
          <h2>{copy.purpose.title}</h2>
          {copy.purpose.items.map(({ title, message, paragraphs }) => (
            <article key={title}>
              <h3>{title}</h3>
              <div><p className="about-statement">{message}</p><SectionParagraphs paragraphs={paragraphs} /></div>
            </article>
          ))}
        </section>
        <section className="vision-analysis">
          <div className="shell split">
            <img className="about-fundus" src={siteUrl('/beelden/OD.png')} alt="Fundusfoto ter illustratie van oogheelkundig onderzoek" width={500} height={500} loading="lazy" />
            <div>
              <h2>{copy.story.title}</h2>
              <SectionParagraphs paragraphs={copy.story.paragraphs} />
              {sightLine && <a className="vision-link" href={siteUrl(articlePath(sightLine))}>Lees het interview met Janna Minderhoud</a>}
            </div>
          </div>
        </section>
        <section className="shell section about-opening">
          <div><h2>{copy.history.title}</h2><SectionParagraphs paragraphs={copy.history.paragraphs} /></div>
          <div>
            {copy.history.items.map(({ title, year, yearVerified, paragraphs }, index) => (
              <details key={title} open={index === 0}>
                <summary>{yearVerified && <time dateTime={String(year)}>{year} · </time>}{title}</summary>
                <SectionParagraphs paragraphs={paragraphs} />
              </details>
            ))}
          </div>
        </section>
        <PageSection title={copy.values.title} tone="mist">
          <SectionParagraphs paragraphs={copy.values.paragraphs} />
          <AboutPoints items={copy.values.items} />
        </PageSection>
        {team.length > 0 && <PageSection title={copy.team.title} id="ons-team">
          <SectionParagraphs paragraphs={copy.team.paragraphs} />
          <TeamGrid members={team} />
        </PageSection>}
        <PageSection id="maatschappelijke-impact" title={copy.ambition.title}>
          <SectionParagraphs paragraphs={copy.ambition.paragraphs} />
          <AboutPoints items={copy.ambition.items} />
          <p>Beoordeel deze uitkomsten samen met de kwaliteit van de screening. Ga bijvoorbeeld na hoe vaak een afwijking pas bij een latere controle aan het licht komt.</p>
          <a className="vision-link" href={siteUrl('/onderzoek-validatie/#onderzoeksgebieden')}>Bekijk onze onderzoeksgebieden</a>
        </PageSection>
        <ContactCallout {...copy.contact} actions={<div className="actions">
          <Button href={siteUrl('/contact/?onderwerp=kennismaking')}>Maak kennis met DonNed</Button>
          <a className="vision-link" href={siteUrl('/samenwerkingen/')}>Bekijk onze samenwerkingen</a>
        </div>} />
      </div>
    </div>
  );
}
