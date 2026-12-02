import { siteUrl } from '../sitePaths';
import Button from './Button';
import VisualPlaceholder from './VisualPlaceholder';
import { homeFundusImage, ui } from '../content';

export default function HomePageHero() {
  return (
    <section className="home-hero">
      <div className="shell home-hero-layout">
        <div className="home-hero-copy">
          <h1>Medische AI voor toegankelijke oogzorg</h1>
          <p>DonNed ontwikkelt en valideert AI-modellen voor de analyse van netvliesbeelden. Door wetenschappelijk onderzoek, klinische expertise en kunstmatige intelligentie te combineren, dragen wij bij aan vroegtijdige opsporing van oogziekten en toegankelijke, kwalitatief hoogwaardige oogzorg.</p>
          <div className="actions">
            <Button href={siteUrl('/contact/')}>{ui.meet}</Button>
            <a className="text-link" href={siteUrl('/retscan/')}>{ui.discover}</a>
          </div>
          <p className="home-hero-topic">
            Onderzoek · Medische AI · Klinische validatie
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
