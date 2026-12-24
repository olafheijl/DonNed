import { siteUrl } from '../sitePaths';
import { articleDate, articlePath, type NewsArticle } from '../content/newsNl';
import { ui } from '../content';

export default function ArticlePreviewGrid({ items }: { items: readonly NewsArticle[] }) {
  return (
    <div className="article-grid news-article-grid">
      {items.map((article) => {
        const href = siteUrl(articlePath(article));
        const meta = [article.category, articleDate(article)].filter(Boolean).join(' · ');
        return (
          <article key={article.id} data-category={article.category}>
            <img className="article-image" data-logo={article.image.logo} src={siteUrl(article.image.src)} alt="" loading="lazy" />
            <p className="meta">{meta}</p>
            <h3>{article.title}</h3>
            <p className="article-summary">{article.summary}</p>
            <a className="text-link" href={href} aria-label={`${ui.more}: ${article.title}`}>
              {ui.more} <span aria-hidden="true">→</span>
            </a>
          </article>
        );
      })}
    </div>
  );
}
