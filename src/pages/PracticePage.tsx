import Button from '../components/Button';
import ContactCallout from '../components/ContactCallout';
import HomePageHero from '../components/HomePageHero';
import PageSection from '../components/PageSection';
import { practiceNl } from '../content/practiceNl';
import { siteUrl } from '../sitePaths';

export default function PracticePage() {
  return (
    <>
      <HomePageHero
        title="AI in uw praktijk"
        topic="Oogscreening met RetScan"
        paragraphs={['Hoe past AI bij de manier waarop u samenwerkt als oogarts, optometrist of opticien? DonNed helpt u stap voor stap te bepalen wat er nodig is voor uw team, uw apparatuur en de zorg voor uw patiënten.']}
        actions={<>
          <Button href="#stappenplan">Bekijk de vijf stappen</Button>
          <a className="text-link" href="#vragen">Veelgestelde vragen</a>
        </>}
      />
      <PageSection id="stappenplan" title="Van eerste gesprek tot evaluatie" tone="mist">
        <ol className="practice-steps">
          {practiceNl.steps.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <a className="text-link" href={siteUrl('/retscan/')}>Hoe werkt RetScan?</a>
      </PageSection>
      <PageSection id="vragen" title="Veelgestelde vragen">
        <div className="practice-questions">
          {practiceNl.questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </PageSection>
      <ContactCallout
        title="Bespreek uw eerste stap"
        paragraphs={['Vertel ons welke rol u speelt in de oogscreening en wat u graag wilt verbeteren. Voor een kennismaking zijn geen patiëntgegevens of netvliesfoto’s nodig.']}
      />
    </>
  );
}
