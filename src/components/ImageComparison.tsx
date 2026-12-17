import { siteUrl } from '../sitePaths';
import { useState, type CSSProperties } from 'react';
import VisualPlaceholder from './VisualPlaceholder';

type ComparisonImage = { src: string; width: number; height: number };

export default function ImageComparison({
  images,
}: { images?: { original: ComparisonImage; heatmap: ComparisonImage } }) {
  const [reveal, setReveal] = useState('50');
  if (images) {
    return (
      <figure className="comparison comparison-paired" style={{ '--reveal': reveal + '%' } as CSSProperties}>
        <div className="comparison-stage">
          <div className="comparison-pane">
            <img {...images.original} src={siteUrl(images.original.src)} alt="Originele fundusfoto" loading="lazy" />
          </div>
          <div className="comparison-pane comparison-heatmap">
            <img {...images.heatmap} src={siteUrl(images.heatmap.src)} alt="Dezelfde fundusfoto met heatmap" loading="lazy" />
          </div>
          <span className="comparison-divider" aria-hidden="true" />
          <input type="range" min="0" max="100" value={reveal} aria-label="Vergelijk origineel fundusbeeld en heatmap" onChange={event => setReveal(event.target.value)} />
        </div>
        <div className="comparison-legend">
          <span>Origineel fundusbeeld</span>
          <span>AI-analyse met heatmap</span>
        </div>
        <figcaption>Versleep de scheidingslijn om het originele fundusbeeld en de heatmap te vergelijken.</figcaption>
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
