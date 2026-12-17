import type { ReactNode } from 'react';
import SectionParagraphs from './SectionParagraphs';
import { siteUrl } from '../sitePaths';
import Button from './Button';
import { ui } from '../content';

export default function ContactCallout({
  title = '[Titel contact en samenwerking]',
  paragraphs = ['[Uitnodiging tot samenwerking]'],
  actions,
}: { title?: string; paragraphs?: readonly string[]; actions?: ReactNode }) {
  return (
    <section className="callout">
      <div className="shell callout-inner">
        <div>
          <h2>{title}</h2>
          <SectionParagraphs paragraphs={paragraphs} />
        </div>
        {actions ?? <Button href={siteUrl('/contact/?onderwerp=kennismaking')}>{ui.meet}</Button>}
      </div>
    </section>
  );
}
