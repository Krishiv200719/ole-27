import { navLinks, site } from '../data/content.js';
import scrollToId from '../hooks/scrollTo.js';

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <footer className="footer">
      <div className="footer__strip" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={site.logoSmall} alt="OLÉ 27 Rangrez logo" width="140" height="140" loading="lazy" />
          <div>
            <p className="footer__ole">OLÉ <span>{site.year}</span></p>
            <p className="footer__theme">
              {site.theme} <span lang="hi">{site.themeDevanagari}</span>
            </p>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer__base">
        <p className="mono footer__credit">
          Made by {site.credit.by} from{' '}
          <a href={site.credit.url} target="_blank" rel="noopener noreferrer">{site.credit.company}</a>
        </p>
      </div>
    </footer>
  );
}
