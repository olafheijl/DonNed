import { siteUrl } from '../sitePaths';
import BrandLogo from './BrandLogo';
import { navigation, ui } from '../content';

export default function SiteFooter({ description = '[Korte bedrijfsomschrijving]' }: { description?: string }) {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <a className="brand" href={siteUrl('/')} aria-label="DonNed — Home">
            <BrandLogo />
          </a>
          <p className="footer-description">{description}</p>
        </div>
        <nav aria-label={ui.footerNav}>
          {navigation.flatMap(group => group.links.some(link => link.path === group.path)
            ? group.links : [group, ...group.links]).map(({ path, title }) => (
            <a key={path} href={siteUrl(path)}>
              {title}
            </a>
          ))}
          <a href={siteUrl('/contact/')}>Contact</a>
        </nav>
        <div className="footer-address">
          <h2>Contact</h2>
          <p><a href={siteUrl('/contact/')}>Naar de contactpagina</a></p>
        </div>
      </div>
      <div className="shell footer-base">
        <span>© DonNed</span>
        <a href={siteUrl('/privacyverklaring/')}>Privacyverklaring</a>
        <a href={siteUrl('/cookiebeleid/')}>Cookiebeleid</a>
      </div>
    </footer>
  );
}
