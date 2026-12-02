import type { CSSProperties } from 'react';

const stepIcons = {
  research: 'M6 3h8l4 4v5M14 3v4h4M6 3H4v17h7M8 9h4m-4 4h3m8.5 4a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zm-1 2.5L22 23',
  model: 'M8 5V2m8 3V2M8 22v-3m8 3v-3M5 8H2m3 8H2m20-8h-3m3 8h-3M5 5h14v14H5zM9 9h6v6H9z',
  validation: 'M8 4H5v17h14V4h-3M9 2h6v4H9zM8 13l3 3 5-6',
};

type PipelineStep = string | {
  title: string;
  description: string;
  icon?: keyof typeof stepIcons;
};

interface Props {
  steps: readonly PipelineStep[];
}

export default function ModelPipeline({ steps }: Props) {
  return (
    <ol
      className="pipeline"
      style={{ '--steps': steps.length } as CSSProperties}
    >
      {steps.map((step, index) => {
        const title = typeof step === 'string' ? step : step.title;
        const description = typeof step === 'string' ? undefined : step.description;
        const icon = typeof step === 'string' ? undefined : step.icon;

        return (
          <li key={title}>
            <span className={icon ? 'step-index step-index-with-icon' : 'step-index'}>
              {icon && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={stepIcons[icon]} />
                </svg>
              )}
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{title}</h3>
            {description && <p>{description}</p>}
          </li>
        );
      })}
    </ol>
  );
}
