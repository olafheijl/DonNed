import SectionParagraphs from '../components/SectionParagraphs';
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

const challengeIcons = {
  growth: 'M3 19h18M5 15l5-5 4 3 6-7m-5 0h5v5',
  capacity: 'M9 4h6v4h4v6h-4v4H9v-4H5V8h4zM3 21h18',
  detection: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
};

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
            <h2>{homepageNl.partners.title}</h2>
            <a className="text-link" href={siteUrl('/samenwerkingen/')}>
              Bekijk samenwerkingen <span aria-hidden="true">→</span>
            </a>
          </header>
          <SectionParagraphs paragraphs={homepageNl.partners.paragraphs} />
          <PartnerCarousel partners={homepageNl.partners.items} />
        </div>
      </section>
      <PageSection title={homepageNl.challenge.title} tone="mist">
        <div className="split care-challenge">
          <SectionParagraphs paragraphs={homepageNl.challenge.paragraphs} />
          <dl className="care-challenge-points">
            {homepageNl.challenge.items.map(({ icon, title, description }) => (
              <div key={icon}>
                <dt>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={challengeIcons[icon]} />
                  </svg>
                  {title}
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageSection>
      <PageSection title={homepageNl.science.title} tone="dark">
        <SectionParagraphs paragraphs={homepageNl.science.paragraphs} />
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
            <SectionParagraphs paragraphs={homepageNl.technology.paragraphs} />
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
            <h3>{homepageNl.retscan.title}</h3>
            <SectionParagraphs paragraphs={homepageNl.retscan.paragraphs} />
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
      <PageSection title={homepageNl.research.title} tone="mist">
        <div className="split">
          <VisualPlaceholder
            label="[Visualisatie onderzoeksproject]"
            kind="graph"
          />
          <div>
            <SectionParagraphs paragraphs={homepageNl.research.paragraphs} />
            <a className="text-link" href={siteUrl('/onderzoek-validatie/#projecten')}>
              {ui.research} →
            </a>
          </div>
        </div>
      </PageSection>
      <PageSection title={sections.news}>
        <div className="article-grid">
          {homepageNl.news.map(({ meta, title, paragraphs }) => (
            <article key={title}>
              <p className="meta">{meta}</p>
              <h3>{title}</h3>
              <SectionParagraphs paragraphs={paragraphs} />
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
