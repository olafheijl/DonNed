import SectionParagraphs from './SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from './Button';
import VisualPlaceholder from './VisualPlaceholder';
import { homeFundusImage, ui } from '../content';
import { homepageNl } from '../content/homepageNl';

export default function HomePageHero() {
  return (
    <section className="home-hero">
      <div className="shell home-hero-layout">
        <div className="home-hero-copy">
          <h1>{homepageNl.hero.title}</h1>
          <SectionParagraphs paragraphs={homepageNl.hero.paragraphs} />
          <div className="actions">
            <Button href={siteUrl('/contact/')}>{ui.meet}</Button>
            <a className="text-link" href={siteUrl('/retscan/')}>{ui.discover}</a>
          </div>
          <p className="home-hero-topic">
            {homepageNl.hero.topic}
          </p>
        </div>
        {homeFundusImage ? (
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
        )}
      </div>
    </section>
  );
}
