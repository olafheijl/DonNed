import { siteUrl } from '../sitePaths';
import { useEffect, useRef, useState } from 'react';
import BrandLogo from './BrandLogo';
import Button from './Button';
import { navigation, ui } from '../content';

export default function SiteHeader({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState('');
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open && !menuOpen) return;
    const dismiss = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!nav.current?.contains(target) && !menuButton.current?.contains(target)) {
        setOpen('');
        setMenuOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (menuOpen) menuButton.current?.focus();
      else if (nav.current?.contains(document.activeElement)) {
        nav.current.querySelector<HTMLAnchorElement>('.nav-group:focus-within > a')?.focus();
      }
      setOpen('');
      setMenuOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open, menuOpen]);

  const menuButton = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 58rem), (hover: none)');
    const resetMenus = () => {
      setMenuOpen(false);
      setOpen('');
    };
    mobile.addEventListener('change', resetMenus);
    const updateLogo = () => setCompact(window.scrollY >= 56);
    updateLogo();
    window.addEventListener('scroll', updateLogo, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateLogo);
      mobile.removeEventListener('change', resetMenus);
    };
  }, []);

  return (
    <header
      className="site-header"
      data-compact={compact}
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
        <nav ref={nav} id="hoofdnavigatie" aria-label={ui.mainNav}>
          {navigation.map(({ path, title, links }) => {
            const active = pathname === path || links.some(link => pathname.startsWith(link.path));
            return (
              <div
                key={path}
                className="nav-group"
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse' && !menuOpen) setOpen(path);
                }}
                onPointerLeave={event => {
                  if (event.pointerType === 'mouse' && !event.currentTarget.querySelector('.nav-panel:focus-within')) setOpen('');
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpen('');
                }}
              >
                <a
                  href={siteUrl(path)}
                  className={active ? 'active' : undefined}
                  aria-current={pathname === path ? 'page' : undefined}
                  onFocus={() => { if (!menuOpen) setOpen(path); }}
                  onKeyDown={event => {
                    if (event.key !== 'ArrowDown') return;
                    event.preventDefault();
                    const group = event.currentTarget.parentElement;
                    setOpen(path);
                    requestAnimationFrame(() => group?.querySelector<HTMLAnchorElement>('.nav-panel a')?.focus());
                  }}
                >
                  <span>{title}</span>
                </a>
                <div className="nav-panel" hidden={!menuOpen && open !== path}>
                  {links.map(link => (
                    <a key={link.path} href={siteUrl(link.path)} aria-current={pathname === link.path ? 'page' : undefined}>
                      {link.title}
                      <small>{link.description}</small>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
          <Button className="nav-contact" href={siteUrl('/contact/')} aria-current={pathname === '/contact/' ? 'page' : undefined}>
            Contact
          </Button>
        </nav>
      </div>
    </header>
  );
}
