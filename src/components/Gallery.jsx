import { useCallback, useEffect, useRef, useState } from 'react';
import { gallery } from '../data/content.js';
import Media from './Media.jsx';

const tones = ['rani', 'haldi', 'maroon', 'leaf', 'kesari', 'neel'];

export default function Gallery() {
  const [active, setActive] = useState(null); // index or null
  const closeRef = useRef(null);
  const lastTrigger = useRef(null);

  const open = (i) => (e) => {
    lastTrigger.current = e.currentTarget;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)),
    []
  );

  useEffect(() => {
    if (active === null) return undefined;
    document.body.classList.add('lightbox-open');
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('lightbox-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  const item = active !== null ? gallery[active] : null;

  return (
    <section id="gallery" className="gallery section" aria-labelledby="gallery-title">
      <div className="container">
        <header className="gallery__head" data-reveal>
          <p className="kicker"><span>04</span> Gallery</p>
          <h2 id="gallery-title" className="display-serif">
            Frames <em>from</em> OLÉ
          </h2>
        </header>

        <ul className="gallery__grid">
          {gallery.map((g, i) => (
            <li key={i} className={`gallery__item gallery__item--${g.shape}`} data-reveal style={{ '--delay': `${(i % 4) * 80}ms` }}>
              <button type="button" className="gallery__btn" onClick={open(i)} aria-label={`Open photo ${i + 1} of ${gallery.length}`}>
                <Media src={g.src} alt={g.alt} position={g.position} label={`Photo ${String(i + 1).padStart(2, '0')}`} tone={tones[i % tones.length]} />
                <span className="gallery__zoom" aria-hidden="true">＋</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__media">
              <Media src={item.src} alt={item.alt} label={`Photo ${String(active + 1).padStart(2, '0')}`} tone={tones[active % tones.length]} eager />
            </div>
            <div className="lightbox__bar">
              <p className="mono">
                {String(active + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                <span className="lightbox__cap">{item.caption}</span>
              </p>
              <div className="lightbox__ctrl">
                <button type="button" className="round-btn round-btn--light" onClick={() => step(-1)} aria-label="Previous photo">←</button>
                <button type="button" className="round-btn round-btn--light" onClick={() => step(1)} aria-label="Next photo">→</button>
                <button ref={closeRef} type="button" className="round-btn round-btn--light" onClick={close} aria-label="Close photo viewer">✕</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
