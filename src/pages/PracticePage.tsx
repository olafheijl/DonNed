import { audiences, practiceNl } from '../content/practiceNl';
import { siteUrl } from '../sitePaths';
import RetinaArt from '../components/RetinaArt';
import Button from '../components/Button';

type Audience = typeof audiences[number];

export default function PracticePage({ audience }: { audience?: Audience }) {
  const overview = siteUrl('/ai-in-uw-praktijk/');
  const contact = siteUrl('/contact/?onderwerp=praktijk');
  return (
    <div className="vision care">
      <section className="vision-intro">
        <div className="shell">
          <div className="vision-copy">
            {audience && <a className="vision-link" href={overview}>← Voor zorgverleners</a>}
            <h1>{audience ? audience.title : <>Voor <em>zorgverleners</em></>}</h1>
            <p>{audience?.intro ?? 'DonNed ontwikkelt RetScan, AI-software die netvliesfoto’s analyseert op tekenen van diabetische retinopathie. Kies uw werkomgeving en ontdek wat dit voor uw team kan betekenen.'}</p>
            {audience && <div className="actions">
              <a className="vision-primary" href="#stappenplan">Bekijk de werkwijze ↓</a>
              <a className="vision-link" href="#start">Pilot of ingebruikname</a>
            </div>}
          </div>
          {audience ? <RetinaArt /> : (
            <nav className="care-choice" aria-label="Kies uw werkomgeving">
              {audiences.map(item => (
                <a key={item.path} href={siteUrl(item.path)}>
                  <strong>{item.title}</strong>
                  {item.focus}
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>
      <div className="vision-sheet">
        <section className="shell section care-columns" id="stappenplan">
          <div>
            <h2>{audience?.heading ?? 'Van eerste gesprek tot evaluatie'}</h2>
            <p>DonNed levert uitsluitend AI-software. Uw organisatie regelt de fotografie, medische beoordeling en vervolgzorg met de betrokken zorgverleners.</p>
            <a className="vision-link" href={siteUrl('/technologie/#retscan')}>Hoe werkt RetScan?</a>
          </div>
          <ol>
            {(audience?.workflow ?? practiceNl.steps).map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>
        {audience && <section className="vision-analysis">
          <div className="shell care-columns">
            <div><h2>{audience.measure}</h2><p>{audience.note}</p>
              <a className="vision-link" href={siteUrl('/technologie/#onderzoek-validatie')}>Onderzoek en validatie</a>
            </div>
            <div className="care-metric">
              <small>Meetpunt voor een pilot</small>
              <strong>{audience.metric}</strong>
              {audience.caption}
            </div>
          </div>
        </section>}
        <section className="shell section care-columns" id="vragen">
          <h2>Veelgestelde vragen</h2>
          <div>
            {(audience?.questions ?? practiceNl.questions).map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
            <details>
              <summary>Is er een koppeling met VIPLive?</summary>
              <p>DonNed werkt met VIPLive aan integratie. Laat vooraf bevestigen welke koppelingen voor uw softwareversie beschikbaar zijn en hoe patiëntgegevens worden beveiligd.</p>
            </details>
          </div>
        </section>
        <section id="start" className="vision-analysis">
          <div className="shell care-columns">
            <h2>Een pilot starten of RetScan inzetten?</h2>
            <div>
              <p>{audience?.preparation ?? 'Bespreek met ons hoe u nu screent. We bekijken welke technische en klinische voorwaarden voor een pilot of reguliere inzet gelden.'}</p>
              <Button href={contact}>{audience?.action ?? 'Neem contact op'}</Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
