import type { TeamMember } from '../content/aboutNl';
import { siteUrl } from '../sitePaths';

export default function TeamGrid({ members }: { members: readonly TeamMember[] }) {
  return (
    <div className="about-team-grid">
      {members.map(({ id, name, role, expertise, intro, portrait, linkedinUrl }) => (
        <article key={id}>
          <img src={siteUrl(portrait.src)} alt={portrait.alt} loading="lazy" />
          <h3>{name}</h3>
          <p><strong>{role}</strong></p>
          <p>{expertise}</p>
          <p>{intro}</p>
          {linkedinUrl && <a className="text-link" href={siteUrl(linkedinUrl)} aria-label={`LinkedIn-profiel van ${name}`}>
            <span aria-hidden="true">in</span> LinkedIn
          </a>}
        </article>
      ))}
    </div>
  );
}
