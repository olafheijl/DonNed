import { useState } from 'react';
import { technologyNl } from '../content/technologyNl';

const nodes = technologyNl.architecture.items;

export default function TechnologyArchitecture() {
  const [selected, setSelected] = useState(0);

  function node(index: number) {
    return (
      <button
        key={index}
        type="button"
        aria-pressed={selected === index}
        aria-controls="architecture-detail"
        onClick={() => setSelected(index)}
      >
        {nodes[index].title}
      </button>
    );
  }

  return (
    <figure className="technology-architecture">
      <div className="architecture-input" data-section-reveal>{node(0)}</div>
      <div className="architecture-analysis" data-section-reveal>
        {[1, 2, 3, 4].map(node)}
      </div>
      <div className="architecture-output" data-section-reveal>{node(5)}</div>
      <div className="architecture-detail" id="architecture-detail" aria-live="polite">
        <strong>{nodes[selected].title}</strong>
        <p>{nodes[selected].paragraphs[0]}</p>
      </div>
      <figcaption>Schematische weergave van de functionele onderdelen van medische AI-analyse.</figcaption>
    </figure>
  );
}
