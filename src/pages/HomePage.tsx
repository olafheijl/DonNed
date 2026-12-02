import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import { useEffect, useRef } from 'react';
import PartnerCarousel from '../components/PartnerCarousel';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
import VisualPlaceholder from '../components/VisualPlaceholder';
import ResearchMetrics from '../components/ResearchMetrics';
import ModelPipeline from '../components/ModelPipeline';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import ContactCallout from '../components/ContactCallout';
import BrandLogo from '../components/BrandLogo';
import { ui, sections, pipeline, audiences, homepagePartners } from '../content';

export default function HomePage() {
  const home = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!home.current || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(':focus-within')) target.classList.add('section-arrived');
      }
    }, { threshold: 0.08 });

    for (const content of home.current.querySelectorAll(':scope > section:not(.home-hero) > .shell')) {
      if (content.getBoundingClientRect().top >= window.innerHeight) observer.observe(content);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stack = home.current;
    const header = document.querySelector('.site-header');
    if (!stack || !header || !('ResizeObserver' in window)) return;

    const sheets = stack.querySelectorAll(':scope > section:not(:last-child)');
    const measure = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const height = borderBoxSize?.[0]?.blockSize ?? target.getBoundingClientRect().height;
        if (target === header) {
          stack.style.setProperty('--sheet-header-height', `${height}px`);
        } else if (target instanceof HTMLElement) {
          target.style.setProperty('--sheet-height', `${height}px`);
        }
      }
    });

    measure.observe(header, { box: 'border-box' });
    sheets.forEach((sheet) => measure.observe(sheet, { box: 'border-box' }));
    return () => measure.disconnect();
  }, []);

  return (
    <div className="home-sheets" ref={home}>
      <HomePageHero />
      <section className="partner-strip">
        <div className="shell">
          <header className="strip-heading">
            <h2>{sections.partners}</h2>
            <a className="text-link" href={siteUrl('/samenwerkingen/')}>
              Bekijk samenwerkingen <span aria-hidden="true">→</span>
            </a>
          </header>
          <PartnerCarousel partners={homepagePartners} />
        </div>
      </section>
      <PageSection title={sections.challenge} tone="mist">
        <h3>Oogzorg toegankelijk houden</h3>
        <p className="lead">
          De vraag naar oogheelkundige zorg neemt toe door vergrijzing, een groeiende zorgvraag en betere behandelmogelijkheden. Tegelijkertijd staat de beschikbare capaciteit van oogartsen en optometristen onder druk.
        </p>
        <p className="lead">
          Veel oogziekten kunnen zich ontwikkelen zonder dat patiënten in een vroeg stadium klachten ervaren. Vroegtijdige opsporing is daarom essentieel om tijdige behandeling mogelijk te maken.
        </p>
        <p className="lead">
          DonNed ontwikkelt medische AI die kan bijdragen aan efficiëntere screening en een betere inzet van beschikbare zorgcapaciteit. Zo ontstaat ruimte voor patiënten die specialistische oogzorg nodig hebben.
        </p>
        <p className="lead">
          Deze ambitie sluit aan bij de visie <i>Juiste oogzorg op de juiste plek</i> van het Nederlands Oogheelkundig Gezelschap, de Optometristen Vereniging Nederland en de Oogvereniging. 
        </p>
        <dl className="compact-stats">
          {[
            'Zorgvraag',
            'Toegang tot oogzorg',
            'Maatschappelijke impact',
          ].map((label) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <strong>[Statistiek]</strong>
                <span>[Wetenschappelijke bron]</span>
              </dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection
        title={sections.science}
        intro="De ontwikkeling van betrouwbare medische AI begint bij een klinische onderzoeksvraag. Bij DonNed combineren we oogheelkundige expertise, wetenschappelijk onderzoek en kunstmatige intelligentie.
               Het initiële RetScan-model is onafhankelijk klinisch gevalideerd. De inzichten uit deze validatie vormen een belangrijk fundament voor de verdere ontwikkeling en optimalisatie van onze AI-modellen."
        tone="dark"
      >
        <ResearchMetrics />
        <Button variant="secondary" href={siteUrl('/onderzoek-validatie/')}>
          {ui.research}
        </Button>
      </PageSection>
      <PageSection title={sections.ai}>
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie modelarchitectuur]"
            kind="architecture"
          />
          <div>
            <p className="lead">We ontwikkelen AI-modellen die patronen in netvliesbeelden leren herkennen. Bij de ontwikkeling besteden we aandacht aan de kwaliteit van de beelden, de annotaties waarmee het model leert en de evaluatie op beelden die het tijdens de training nog niet heeft gezien.</p>
            <a className="text-link" href={siteUrl('/ai-technologie/')}>
              {ui.technology} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ModelPipeline steps={pipeline} />
      </PageSection>
      <PageSection title="RetScan" tone="mist" hideTitle>
        <div className='split'>
          <div className="retscan-intro">
            <BrandLogo product />
            <p className="lead">RetScan is de medische AI-technologie van DonNed voor oogscreening. De technologie analyseert netvliesfoto’s met als doel zorgverleners te ondersteunen bij het herkennen van beelden die verdere beoordeling vragen.</p>
            <Button href={siteUrl('/retscan/')}>
              {ui.discover}
            </Button>
          </div>
          <img
            className="retscan-figure"
            src={siteUrl('/beelden/Fundus analyse.png')}
            alt="Visualisatie van RetScan"
            loading="lazy"
          />
        </div>
      </PageSection>
      <PageSection
        title={sections.practice}
        intro="[Beschrijving klinische implementatie]"
      >
        <div className="editorial-grid">
          {audiences.map((label) => (
            <article key={label}>
              <VisualPlaceholder label="[Afbeelding doelgroep]" />
              <h3>{label}</h3>
              <p>[Beschrijving doelgroep]</p>
              <a className="text-link" href={siteUrl('/samenwerkingen/#implementatie')}>
                {ui.more} →
              </a>
            </article>
          ))}
        </div>
      </PageSection>
      <PageSection
        title={sections.projects}
        intro="[Introductie onderzoeksprojecten]"
        tone="mist"
      >
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie onderzoeksproject]"
            kind="graph"
          />
          <div>
            <h3>[Titel onderzoeksproject]</h3>
            <p>[Beschrijving onderzoeksproject]</p>
            <a className="text-link" href={siteUrl('/onderzoek-validatie/#projecten')}>
              {ui.research} →
            </a>
          </div>
        </div>
      </PageSection>
      <PageSection title={sections.news}>
        <ArticlePreviewGrid />
        <div className="actions">
          <a className="text-link" href={siteUrl('/nieuws-inzichten/')}>
            Bekijk nieuws & inzichten →
          </a>
          <a className="text-link" href={siteUrl('/onderzoek-validatie/#publicaties')}>
            {ui.publications} →
          </a>
        </div>
      </PageSection>
      <ContactCallout />
    </div>
  );
}
