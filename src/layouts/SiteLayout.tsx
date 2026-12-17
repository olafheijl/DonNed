import type { ReactNode } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { ui } from '../content';
import { homepageNl } from '../content/homepageNl';

export default function SiteLayout({
  pathname,
  children,
}: {
  pathname: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#inhoud">
        {ui.skip}
      </a>
      <SiteHeader pathname={pathname} />
      <main id="inhoud">{children}</main>
      <SiteFooter description={(pathname === '/' || pathname === '/ai-in-uw-praktijk/' || pathname === '/retscan/' || pathname === '/ai-technologie/' || pathname === '/onderzoek-validatie/' || pathname === '/samenwerkingen/' || pathname === '/over-donned/' || pathname === '/contact/' || pathname === '/privacyverklaring/' || pathname === '/cookiebeleid/' || pathname.startsWith('/nieuws-inzichten/')) ? homepageNl.footer : undefined} />
    </>
  );
}
