import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import { collaborationsNl as copy } from '../content/collaborationsNl';

type CollaborationItem = {
  title: string;
  description: string;
};

function CollaborationPoints({ items, className }: { items: readonly CollaborationItem[]; className: string }) {
  return (
    <dl className={`collaboration-list ${className}`}>
      {items.map(({ title, description }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CollaborationsPage() {
  const contact = siteUrl('/contact/?onderwerp=samenwerking');
  return (
    <div className="vision collaborations">
      <section className="vision-intro">
        <div className="shell">
          <div className="vision-copy">
            <h1>{copy.hero.title}</h1>
            <SectionParagraphs paragraphs={copy.hero.paragraphs} />
            <div className="actions">
              <a className="vision-primary" href={contact}>Samenwerken met DonNed</a>
              <a className="vision-link" href="#samenwerkingspartners">Ontdek onze partners</a>
            </div>
          </div>
          <div className="collaboration-network" role="img" aria-label="DonNed verbindt wetenschap, klinische expertise en technologie">
            <svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
              {[0, 120, 240].map(angle => (
                <g key={angle} transform={`rotate(${angle} 250 250)`}>
                  <circle cx="250" cy="155" r="141" />
                  <circle cx="250" cy="155" r="133" strokeDasharray="1 6" />
                  <circle className="network-node" cx="250" cy="14" r="4" />
                </g>
              ))}
            </svg>
            <span className="network-center">DonNed</span>
            <span className="network-science">Wetenschap</span>
            <span className="network-clinical">Klinische expertise</span>
            <span className="network-technology">Technologie</span>
          </div>
        </div>
      </section>
      <div className="vision-sheet">
        <PageSection title={copy.vision.title} label={copy.vision.label}>
          <SectionParagraphs paragraphs={copy.vision.paragraphs} />
          <CollaborationPoints items={copy.vision.items} className="collaboration-vision" />
        </PageSection>

        <PageSection title={copy.partners.title} label={copy.partners.label} id="samenwerkingspartners" tone="mist">
          <span id="wetenschap" />
          <SectionParagraphs paragraphs={copy.partners.paragraphs} />
          {copy.partners.items.map(partner => (
            <article className="split collaboration-partner" key={partner.title}>
              <div className="collaboration-partner-mark" aria-hidden="true">
                <img src={siteUrl(`/merken/${encodeURIComponent(partner.logo)}`)} alt="" />
              </div>
              <div>
                <p className="meta">{partner.category}</p>
                <h3>{partner.title}</h3>
                <SectionParagraphs paragraphs={partner.paragraphs} />
                {'website' in partner && <a className="text-link" href={partner.website}>Bezoek {partner.wordmark}</a>}
              </div>
            </article>
          ))}
        </PageSection>

        <PageSection title={copy.nog.title} id="nog">
          <SectionParagraphs paragraphs={copy.nog.paragraphs} />
          <a className="text-link" href={siteUrl('/nieuws-inzichten/juiste-oogzorg-op-de-juiste-plek/')}>
            Lees over de gezamenlijke visie op oogzorg
          </a>
        </PageSection>

        <PageSection title={copy.opportunities.title} label={copy.opportunities.label} tone="dark">
          <SectionParagraphs paragraphs={copy.opportunities.paragraphs} />
          <CollaborationPoints items={copy.opportunities.items} className="collaboration-pairs collaboration-opportunities" />
        </PageSection>

        <PageSection title={copy.organizations.title} label={copy.organizations.label} id="implementatie" tone="mist">
          <SectionParagraphs paragraphs={copy.organizations.paragraphs} />
          <CollaborationPoints items={copy.organizations.items} className="collaboration-pairs" />
          <div className="actions"><Button href={contact}>Bespreek de mogelijkheden</Button></div>
        </PageSection>

        <ContactCallout {...copy.contact} actions={<div className="actions">
          <Button href={contact}>Kennismaken met DonNed</Button>
          <Button variant="petrol" href={siteUrl('/onderzoek-validatie/#onderzoeksgebieden')}>Bekijk onze onderzoeksgebieden</Button>
        </div>} />
      </div>
    </div>
  );
}
