import type { ComponentProps } from 'react';
import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import { PipelineIcon } from '../components/ModelPipeline';
import PageSection from '../components/PageSection';
import SectionParagraphs from '../components/SectionParagraphs';
import SectionStack from '../components/SectionStack';
import { collaborationsNl as copy } from '../content/collaborationsNl';

type CollaborationItem = {
  title: string;
  description: string;
  icon: ComponentProps<typeof PipelineIcon>['name'];
};

function CollaborationPoints({ items, className }: { items: readonly CollaborationItem[]; className: string }) {
  return (
    <dl className={`care-challenge-points ${className}`}>
      {items.map(({ title, description, icon }) => (
        <div key={title} data-section-reveal>
          <dt><PipelineIcon name={icon} />{title}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CollaborationsPage() {
  const contact = siteUrl('/contact/?onderwerp=samenwerking');
  return (
    <SectionStack>
      <HomePageHero
        {...copy.hero}
        topic=""
        actions={<>
          <Button href={contact}>Samenwerken met DonNed</Button>
          <Button variant="petrol" href="#samenwerkingspartners">Ontdek onze partners</Button>
        </>}
        visual={
          <div className="collaboration-network" role="img" aria-label="DonNed verbindt wetenschap, klinische expertise en technologie">
            <svg viewBox="0 0 320 256" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M160 128V41m0 87L76 211m84-83 84 83" />
              <circle cx="160" cy="128" r="44" />
            </svg>
            <span className="network-center">DonNed</span>
            <span className="network-science">Wetenschap</span>
            <span className="network-clinical">Klinische expertise</span>
            <span className="network-technology">Technologie</span>
          </div>
        }
      />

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

      <PageSection title={copy.expertise.title} label={copy.expertise.label}>
        <SectionParagraphs paragraphs={copy.expertise.paragraphs} />
        <div className="split">
          <div className="technology-hero-visual">
            <img src={siteUrl('/beelden/OD.png')} alt="Fundusfoto van het netvlies" width={500} height={500} loading="lazy" />
            <svg viewBox="0 0 300 230" fill="none" aria-hidden="true">
              <path d="M49 85l63-24 33 51 59-43 50 53-73 47-36-57-57 53M145 112l109 10" />
              <g>{[[49,85],[112,61],[145,112],[204,69],[254,122],[181,169],[88,165]].map(([x,y]) => <circle key={x} cx={x} cy={y} r={4} />)}</g>
            </svg>
          </div>
          <CollaborationPoints items={copy.expertise.items} className="collaboration-expertise" />
        </div>
        <div className="actions"><Button href={siteUrl('/ai-technologie/')}>Meer over onze technologie</Button></div>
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
    </SectionStack>
  );
}
