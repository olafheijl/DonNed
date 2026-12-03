import SectionParagraphs from '../components/SectionParagraphs';
import { legalNl } from '../content/legalNl';
import { siteUrl } from '../sitePaths';

function LegalPage({ slug }: { slug: keyof typeof legalNl }) {
  const page = legalNl[slug];

  return (
    <article className="section shell story news-story">
      <header>
        <h1>{page.title}</h1>
        <p className="lead">{page.intro}</p>
      </header>
      {page.sections.map(({ title, paragraphs, links }) => (
        <section className="news-story-section" key={title}>
          <h2>{title}</h2>
          <SectionParagraphs paragraphs={paragraphs} />
          {links?.map(({ href, label }) => (
            <p key={href}><a className="text-link" href={siteUrl(href)}>{label}</a></p>
          ))}
        </section>
      ))}
    </article>
  );
}

export const PrivacyPage = () => <LegalPage slug="privacyverklaring" />;
export const CookiesPage = () => <LegalPage slug="cookiebeleid" />;
