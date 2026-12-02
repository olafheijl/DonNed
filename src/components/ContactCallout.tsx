import { siteUrl } from '../sitePaths';
import Button from './Button';
import { ui } from '../content';

export default function ContactCallout({
  title = '[Titel contact en samenwerking]',
  intro = '[Uitnodiging tot samenwerking]',
}: { title?: string; intro?: string }) {
  return (
    <section className="callout">
      <div className="shell callout-inner">
        <div>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <Button href={siteUrl('/contact/')}>
          {ui.meet}
        </Button>
      </div>
    </section>
  );
}
