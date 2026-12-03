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
            <a className="article-image" href={href} aria-label={article.title}>
              <img src={siteUrl(article.image.src)} alt="" loading="lazy" />
            </a>
            <p className="meta">{meta}</p>
            <h3><a href={href}>{article.title}</a></h3>
            <p>{article.summary}</p>
            <a className="text-link" href={href} aria-label={`${ui.more}: ${article.title}`}>
              {ui.more} <span aria-hidden="true">→</span>
            </a>
          </article>
        );
      })}
    </div>
  );
}
