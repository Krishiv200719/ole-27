import { useRef } from 'react';
import { editions } from '../data/content.js';

export default function Editions() {
  const track = useRef(null);
  const nudge = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.edition');
    const step = card ? card.getBoundingClientRect().width + 24 : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section id="editions" className="editions section" aria-labelledby="editions-title">
      <div className="container editions__head" data-reveal>
        <div>
          <p className="kicker"><span>03</span> The archive</p>
          <h2 id="editions-title" className="display-serif">
            Past <em>editions</em>
          </h2>
        </div>
        <div className="editions__ctrl">
          <p className="mono editions__hint">Drag / swipe →</p>
          <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Previous editions">←</button>
          <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Next editions">→</button>
        </div>
      </div>

      <ul className="editions__track" ref={track} tabIndex={0} aria-label="Previous OLÉ editions">
        {editions.map((ed, i) => (
          <li
            key={ed.name}
            className={`edition pat-${ed.pattern}${ed.image ? ' edition--art' : ''}`}
            style={{ '--c': ed.color, '--r': `${(i % 2 ? 1 : -1) * 1.2}deg` }}
          >
            {ed.image && (
              <img className="edition__img" src={ed.image} alt={ed.alt ?? `${ed.name} logo`} width="800" height="800" loading="lazy" decoding="async" />
            )}
            <div className="edition__vinyl" aria-hidden="true" />
            <div className="edition__body">
              <p className="edition__meta mono">
                <span>OLÉ</span>
                <span>{ed.year ?? 'Year — TBA'}</span>
              </p>
              <h3 className="edition__name">
                {(ed.lines ?? ed.name.split(' ')).map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              {ed.description && <p className="edition__desc">{ed.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
