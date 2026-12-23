import { siteUrl } from '../sitePaths';
import { useEffect, useRef, useState } from 'react';
import { audiences } from '../content/practiceNl';
import BrandLogo from './BrandLogo';
import Button from './Button';
import { navigation, ui } from '../content';

export default function SiteHeader({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [careOpen, setCareOpen] = useState(false);
  const careLink = useRef<HTMLAnchorElement>(null);
  const careGroup = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!careOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!careGroup.current?.contains(event.target as Node)) setCareOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (careGroup.current?.contains(document.activeElement)) careLink.current?.focus();
      setCareOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [careOpen]);

  const menuButton = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateLogo = () => setCompact(window.scrollY >= 56);
    updateLogo();
    window.addEventListener('scroll', updateLogo, { passive: true });
    return () => window.removeEventListener('scroll', updateLogo);
  }, []);

  return (
    <header
      className="site-header"
      data-compact={compact}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen && !careOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <a className="brand header-brand" href={siteUrl('/')} aria-label="DonNed — Home">
          <span className="header-brand-wordmark" aria-hidden="true">
            <BrandLogo />
          </span>
          <img
            className="header-brand-mark"
            src={siteUrl('/merken/Favicon%20DONNED.png')}
            alt=""
            width={492}
            height={507}
          />
        </a>
        <Button
          className="menu-toggle"
          showArrow={false}
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="hoofdnavigatie"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true">☰</span> {ui.menu}
        </Button>
        <nav id="hoofdnavigatie" aria-label={ui.mainNav}>
          {navigation.map(([path, label]) => {
            const active =
              path === '/' ? pathname === path : pathname.startsWith(path);
            const linkProps = {
              href: siteUrl(path),
              'aria-current': pathname === path ? 'page' as const : undefined,
              onClick: () => setMenuOpen(false),
            };

            if (path === '/ai-in-uw-praktijk/') {
              return (
                <div
                  key={path}
                  className="care-nav"
                  ref={careGroup}
                  onPointerEnter={event => {
                    if (event.pointerType === 'mouse' && !menuOpen) setCareOpen(true);
                  }}
                  onPointerLeave={event => {
                    if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) {
                      setCareOpen(false);
                    }
                  }}
                  onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setCareOpen(false);
                  }}
                >
                  <a
                    ref={careLink}
                    className={active ? 'active' : undefined}
                    {...linkProps}
                    onFocus={() => setCareOpen(true)}
                    onKeyDown={event => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        setCareOpen(true);
                        requestAnimationFrame(() => careGroup.current?.querySelector<HTMLAnchorElement>('#care-links a')?.focus());
                      }
                    }}
                  >
                    <span>{label}</span>
                  </a>
                  <div id="care-links" hidden={!careOpen && !menuOpen}>
                    {audiences.map(({ path, title }) => (
                      <a key={path} href={siteUrl(path)} aria-current={pathname === path ? 'page' : undefined}>
                        {title}
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            if (path === '/contact/') {
              return <Button key={path} className="nav-contact" {...linkProps}>{label}</Button>;
            }

            return (
              <a
                key={path}
                className={active ? 'active' : undefined}
                {...linkProps}
              >
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
