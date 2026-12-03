import { researchNl, type ResearchPublication, type VerifiedStudy } from '../content/researchNl';
import { siteUrl } from '../sitePaths';

export function ResearchResults({ study }: { study: VerifiedStudy }) {
  const { anyDr, moreThanMildDr, visionThreateningDr } = study.outcomes;
  const [anyLabel, mildLabel, visionLabel] = researchNl.results.outcomes;
  const rows = [
    { label: anyLabel.title, ...anyDr },
    { label: mildLabel.title, ...moreThanMildDr },
    { label: visionLabel.title, ...visionThreateningDr },
  ];
  const metrics = [
    ['Sensitiviteit Any-DR', anyDr.sensitivity.value],
    ['Specificiteit Any-DR', anyDr.specificity.value],
    ['Sensitiviteit more-than-mild DR', moreThanMildDr.sensitivity.value],
    ['Sensitiviteit vision-threatening DR', visionThreateningDr.sensitivity.value],
  ];

  return (
    <>
      <dl className="metric-grid">
        {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><strong>{value}</strong></dd></div>)}
      </dl>
      <div className="research-table" role="region" aria-label="Resultatentabel van de validatiestudie" tabIndex={0}>
        <table>
          <caption>Resultaten voor het initiële RetScan-model</caption>
          <thead><tr>
            <th scope="col">Klinische uitkomstmaat</th>
            <th scope="col">Sensitiviteit</th>
            <th scope="col">95%-betrouwbaarheidsinterval sensitiviteit</th>
            <th scope="col">Specificiteit</th>
            <th scope="col">95%-betrouwbaarheidsinterval specificiteit</th>
          </tr></thead>
          <tbody>{rows.map(({ label, sensitivity, specificity }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{sensitivity.value}</td><td>{sensitivity.confidenceInterval}</td>
              <td>{specificity?.value ?? 'Niet gerapporteerd'}</td>
              <td>{specificity?.confidenceInterval ?? 'Niet gerapporteerd'}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <dl className="research-study-details">
        {[
          ['Onderzoekspopulatie', study.population], ['Omvang van de dataset', study.datasetSize],
          ['Onderzoeksopzet', study.design], ['Referentiestandaard', study.referenceStandard],
          ['Onderzochte modelversie', study.modelVersion],
        ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <p>Bron: <a className="text-link" href={siteUrl(study.sourceUrl)}>{study.source}</a></p>
    </>
  );
}

export function PublicationEntry({ publication }: { publication: ResearchPublication }) {
  const { title, authors, year, journal, type, summary, source, reportUrl } = publication;
  const sourceUrl = source.url ?? `https://doi.org/${source.doi}`;

  return (
    <article className="publication">
      <p className="meta">{type}</p>
      <h3>{title}</h3>
      <p>{[authors.join(', '), year, journal].filter(Boolean).join(' · ')}</p>
      <p>{summary}</p>
      <div className="actions">
        <a className="text-link" href={siteUrl(sourceUrl)}>{source.doi ? `DOI: ${source.doi}` : 'Oorspronkelijke publicatie'}</a>
        {reportUrl && <a className="text-link" href={siteUrl(reportUrl)}>Openbaar onderzoeksrapport</a>}
      </div>
    </article>
  );
}
