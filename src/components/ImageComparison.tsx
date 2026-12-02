import { useState, type CSSProperties } from 'react';
import VisualPlaceholder from './VisualPlaceholder';

export default function ImageComparison({ exampleImage }: { exampleImage?: string }) {
  const [reveal, setReveal] = useState('50');
  if (exampleImage) {
    return (
      <figure className="comparison comparison-example" style={{ '--reveal': reveal + '%' } as CSSProperties}>
        <div className="comparison-stage">
          <div className="comparison-pane">
            <img src={exampleImage} alt="Originele fundusfoto ter illustratie" width={500} height={500} loading="lazy" />
          </div>
          <div className="comparison-pane comparison-example-overlay" aria-hidden="true">
            <img src={exampleImage} alt="" width={500} height={500} loading="lazy" />
            <span>Ruimte voor heatmap</span>
          </div>
          <span className="comparison-divider" aria-hidden="true" />
          <input type="range" min="0" max="100" value={reveal} aria-label="Vergelijk origineel fundusbeeld en heatmap" onChange={event => setReveal(event.target.value)} />
        </div>
        <div className="comparison-legend">
          <span>Origineel fundusbeeld</span>
          <span>AI-analyse met heatmap</span>
        </div>
        <figcaption>Illustratieve vergelijking. Dit voorbeeld toont geen analyseresultaat van RetScan.</figcaption>
      </figure>
    );
  }
  return (
    <div
      className="comparison"
      style={{ '--reveal': reveal + '%' } as CSSProperties}
    >
      <div className="comparison-stage">
        <VisualPlaceholder label="[Origineel netvliesbeeld]" kind="retina" />
        <div className="comparison-overlay">
          <VisualPlaceholder
            label="[Visualisatie AI-analyse]"
            kind="architecture"
          />
        </div>
      </div>
      <label>
        Vergelijk origineel en AI-analyse{' '}
        <input
          type="range"
          min="0"
          max="100"
          value={reveal}
          onChange={(event) => setReveal(event.target.value)}
        />
      </label>
      <div className="comparison-legend">
        <span>AI-analyse</span>
        <span>Origineel netvliesbeeld</span>
      </div>
      <p>[Beschrijving heatmap]</p>
    </div>
  );
}
