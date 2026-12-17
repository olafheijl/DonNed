import type { ReactNode } from 'react';
import SectionParagraphs from './SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from './Button';
import VisualPlaceholder from './VisualPlaceholder';
import { homeFundusImage, ui } from '../content';
import { homepageNl } from '../content/homepageNl';

export default function HomePageHero({
  title = homepageNl.hero.title,
  paragraphs = homepageNl.hero.paragraphs,
  topic = homepageNl.hero.topic,
  actions,
  visual,
}: { title?: string; paragraphs?: readonly string[]; topic?: string; actions?: ReactNode; visual?: ReactNode }) {
  return (
    <section className="home-hero">
      <div className="shell home-hero-layout">
        <div className="home-hero-copy">
          <h1>{title}</h1>
          <SectionParagraphs paragraphs={paragraphs} />
          <div className="actions">
            {actions ?? <>
              <Button href={siteUrl('/contact/?onderwerp=kennismaking')}>{ui.meet}</Button>
              <a className="text-link" href="#aanpak">Ontdek onze aanpak</a>
            </>}
          </div>
          {topic && <p className="home-hero-topic">{topic}</p>}
        </div>
        {visual ?? (homeFundusImage ? (
          <img
            className="home-hero-photo"
            src={siteUrl(homeFundusImage)}
            alt="Fundusfoto van het netvlies"
            width={502}
            height={497}
            fetchPriority="high"
          />
        ) : (
          <VisualPlaceholder label="[Afbeelding netvliesanalyse]" kind="retina" />
        ))}
      </div>
    </section>
  );
}
