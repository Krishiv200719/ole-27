import { useEffect, useRef, useState } from 'react';
import { navLinks, site, emails } from '../data/content.js';
import scrollToId from '../hooks/scrollTo.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    if (open) {
      window.addEventListener('keydown', onKey);
      setTimeout(() => firstLinkRef.current?.focus(), 350);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    // wait for the menu to start closing so the scroll is visible
    setTimeout(() => scrollToId(id), 280);
    btnRef.current?.focus({ preventScroll: true });
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <a href="#home" className="nav__brand" onClick={go('home')} aria-label="OLÉ 2027 — back to top">
        <img src={site.logoSmall} alt="" width="44" height="44" />
        <span className="nav__brand-text">
          OLÉ<sup>’27</sup>
        </span>
      </a>

      <button
        ref={btnRef}
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="nav__toggle-label">{open ? 'Close' : 'Menu'}</span>
        <span className="nav__burger" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <div id="site-menu" className="menu" aria-hidden={!open} inert={open ? undefined : ''}>
        <div className="menu__fabric" aria-hidden="true">
          {site.menuImage && (
            <img
              className="menu__photo"
              src={site.menuImage.src}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ objectPosition: site.menuImage.position }}
            />
          )}
        </div>
        <nav className="menu__inner" aria-label="Main">
          <ol className="menu__list">
            {navLinks.map((l, i) => (
              <li key={l.id} style={{ '--i': i }}>
                <a ref={i === 0 ? firstLinkRef : null} href={`#${l.id}`} onClick={go(l.id)}>
                  <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu__text">{l.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="menu__aside">
            <p className="menu__deva">{site.themeDevanagari}</p>
            <p className="mono">OLÉ {site.year} · {site.theme}</p>
            <a className="menu__mail" href={`mailto:${emails[0]}`}>{emails[0]}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
