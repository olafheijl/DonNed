import { useEffect } from 'react';
import { pages, technologyLinks } from '../content';
import { siteUrl } from '../sitePaths';

// Bookmarks from the former combined page can point to a chapter or a subsection.
function followBookmark() {
  const id = window.location.hash.slice(1);
  if (!id) return;
  const chapter = technologyLinks.find(link => link.path === '/' + id + '/');
  let target = chapter?.path;
  if (['werking-retscan', 'retscan-validation-note-title'].includes(id)) target = '/retscan/#' + id;
  if (id === 'technologische-expertise') target = '/ai-technologie/#' + id;
  if (['wetenschappelijke-uitgangspunten', 'retscan-validatie', 'publicaties', 'onderzoeksgebieden',
    'projecten', 'maculadegeneratie', 'zonmw-consortium'].includes(id)) target = '/onderzoek-validatie/#' + id;
  if (target) {
    const url = new URL(siteUrl(target), window.location.origin);
    url.search = window.location.search;
    window.location.replace(url.href);
  }
}

export default function TechnologyOverview() {
  useEffect(() => {
    followBookmark();
    window.addEventListener('hashchange', followBookmark);
    return () => window.removeEventListener('hashchange', followBookmark);
  }, []);

  return (
    <>
      <header className="mist">
        <div className="shell technology-index">
          <h1>{pages.technologie.title}</h1>
          <p>{pages.technologie.intro}</p>
        </div>
      </header>
      <nav className="shell technology-index" aria-label="Technologie">
        {technologyLinks.map(link => (
          <a key={link.path} href={siteUrl(link.path)}>
            <h2>{link.title}</h2>
            <span>{link.description}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
