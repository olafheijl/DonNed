import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import { useEffect, useRef } from 'react';
import PartnerCarousel from '../components/PartnerCarousel';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
import VisualPlaceholder from '../components/VisualPlaceholder';
import ModelPipeline from '../components/ModelPipeline';
import ContactCallout from '../components/ContactCallout';
import BrandLogo from '../components/BrandLogo';
import { ui, sections } from '../content';
import { homepageNl } from '../content/homepageNl';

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
          <p>{homepageNl.partners.intro}</p>
          <PartnerCarousel partners={homepageNl.partners.items} />
        </div>
      </section>
      <PageSection title={homepageNl.challenge.title} tone="mist">
        {homepageNl.challenge.paragraphs.map((paragraph) => (
          <p className="lead" key={paragraph}>{paragraph}</p>
        ))}
        <p className="lead">
          Onze ambitie sluit aan bij <cite>Juiste oogzorg op de juiste plek</cite>, de visie van het Nederlands Oogheelkundig Gezelschap, de Optometristen Vereniging Nederland en de Oogvereniging (maart 2020).
        </p>
        <dl className="compact-stats">
          {homepageNl.challenge.items.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection title={homepageNl.science.title} intro={homepageNl.science.intro} tone="dark">
        <p>{homepageNl.science.validation}</p>
        <dl className="metric-grid">
          {homepageNl.science.outcomes.map(({ group, measure }) => (
            <div key={`${group}-${measure}`}>
              <dt>{group}</dt>
              <dd><strong>{measure}</strong></dd>
            </div>
          ))}
        </dl>
        <Button variant="secondary" href={siteUrl('/onderzoek-validatie/')}>
          {ui.research}
        </Button>
      </PageSection>
      <PageSection title={homepageNl.technology.title}>
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie modelarchitectuur]"
            kind="architecture"
          />
          <div>
            <p className="lead">{homepageNl.technology.intro}</p>
            <a className="text-link" href={siteUrl('/ai-technologie/')}>
              {ui.technology} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ModelPipeline steps={homepageNl.technology.steps} />
      </PageSection>
      <PageSection title="RetScan" tone="mist" hideTitle>
        <div className="split">
          <div className="retscan-intro">
            <BrandLogo product />
            <p className="meta">{homepageNl.retscan.label}</p>
            <h3>{homepageNl.retscan.title}</h3>
            <p className="lead">{homepageNl.retscan.intro}</p>
            <p className="lead">{homepageNl.retscan.triage}</p>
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
      <PageSection title={homepageNl.research.title} intro={homepageNl.research.intro} tone="mist">
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie onderzoeksproject]"
            kind="graph"
          />
          <div>
            {homepageNl.research.areas.map(({ status, title, description }) => (
              <div key={title}>
                <p className="meta">{status}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
            <a className="text-link" href={siteUrl('/onderzoek-validatie/#projecten')}>
              {ui.research} →
            </a>
          </div>
        </div>
      </PageSection>
      <PageSection title={sections.news}>
        <div className="article-grid">
          {homepageNl.news.map(({ meta, title, description, source }) => (
            <article key={title}>
              <p className="meta">{meta}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <p>Bron: <cite>{source}</cite></p>
            </article>
          ))}
        </div>
        <div className="actions">
          <a className="text-link" href={siteUrl('/nieuws-inzichten/')}>
            Bekijk nieuws & inzichten →
          </a>
          <a className="text-link" href={siteUrl('/onderzoek-validatie/#publicaties')}>
            {ui.publications} →
          </a>
        </div>
      </PageSection>
      <ContactCallout {...homepageNl.contact} />
    </div>
  );
}
