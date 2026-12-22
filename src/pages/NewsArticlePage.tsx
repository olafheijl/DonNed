import { siteUrl } from '../sitePaths';
import Button from '../components/Button';
import SectionParagraphs from '../components/SectionParagraphs';
import PageSection from '../components/PageSection';
import ArticlePreviewGrid from '../components/ArticlePreviewGrid';
import { articleDate, publishedArticles, type NewsArticle } from '../content/newsNl';

export default function NewsArticlePage({ article }: { article: NewsArticle }) {
  const overview = siteUrl('/nieuws-inzichten/');
  const related = publishedArticles.filter(({ id }) => id !== article.id).slice(0, 3);

  return (
    <>
      <article className="section shell story news-story">
        <a className="text-link" href={overview}>← Naar Nieuws & inzichten</a>
        <p className="meta">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="news-byline">
          {[article.author, article.source ?? articleDate(article)].filter(Boolean).join(' · ')}
        </p>
        <p className="lead">{article.summary}</p>
        <figure className="news-story-image">
          <img data-logo={article.image.logo} src={siteUrl(article.image.src)} alt={article.image.alt} />
          {article.image.caption && <figcaption>{article.image.caption}</figcaption>}
        </figure>
        {article.introduction && <SectionParagraphs paragraphs={article.introduction} />}
        {article.sections.map(({ title, paragraphs, link }) => (
          <section className="news-story-section" key={title}>
            <h2>{title}</h2>
            <SectionParagraphs paragraphs={paragraphs} />
            {link && <a className="text-link" href={siteUrl(link.href)}>{link.label}</a>}
          </section>
        ))}
        {article.source && <p className="news-byline">
          Bron: {article.sourceUrl ? <a className="text-link" href={siteUrl(article.sourceUrl)}>{article.source}</a> : <cite>{article.source}</cite>}
        </p>}
      </article>
      {related.length > 0 && <PageSection title="Gerelateerde artikelen" tone="mist">
        <ArticlePreviewGrid items={related} />
      </PageSection>}
      <div className="shell news-story-back"><Button href={overview}>Terug naar Nieuws & inzichten</Button></div>
    </>
  );
}
