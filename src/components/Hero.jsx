import { useEffect, useRef } from 'react';
import { hero, site } from '../data/content.js';
import { Booti, Star, Paisley } from './Motifs.jsx';

export default function Hero() {
  const deckRef = useRef(null);

  // Hold the disc's motion while the hero is off screen: the lift plays when it is seen,
  // and the idle float does not run in the background.
  useEffect(() => {
    const el = deckRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle('is-paused', !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" className="hero" aria-label="OLÉ 2027 — Rangrez">
      <div className="hero__paper" aria-hidden="true" />
      <div className="hero__strip" aria-hidden="true" />

      <div className="hero__top container">
        <p className="mono hero__eyebrow">
          <span className="dot" /> {hero.eyebrow}
        </p>
        <p className="mono hero__edition">
          OLÉ <b>{site.year}</b>
        </p>
      </div>

      <div className="hero__stage container">
        {/* Vintage record player (photo) with the OLÉ disc lifting out of its platter */}
        <div className="hero__sleeve-wrap" ref={deckRef}>
          <img className="hero__player" src={hero.player.src} alt="" width="1136" height="1141" />
          <div className="hero__platter">
            <span className="hero__disc-contact" aria-hidden="true" />
            <span className="hero__disc-shadow" aria-hidden="true" />
            <div className="hero__disc">
              <div className="hero__vinyl">
                <div className="hero__grooves" aria-hidden="true" />
                <img className="hero__badge" src={site.logo} alt="OLÉ 27 Rangrez logo" width="600" height="600" />
              </div>
              <span className="hero__disc-sheen" aria-hidden="true" />
            </div>
          </div>
          <img className="hero__tonearm" src={hero.player.tonearm} alt="" width="1136" height="1141" />
        </div>

        <div className="hero__copy">
          <p className="hero__deva" lang="hi">{site.themeDevanagari}</p>
          <p className="hero__lede">
            OLÉ {site.year}
          </p>
          <div className="hero__cassette" aria-hidden="true">
            <span className="hero__reel" />
            <span className="mono">{hero.sideB}</span>
            <span className="hero__reel" />
          </div>
        </div>

        <Booti className="hero__booti hero__booti--a" color="#E0337A" />
        <Booti className="hero__booti hero__booti--b" color="#EDB333" />
        <Star className="hero__star" color="#E86A2B" />
        <Paisley className="hero__paisley" color="#6E1B26" />
      </div>

      <h1 className="hero__title" aria-label={`OLÉ ${site.year} — ${site.theme}`}>
        <span className="hero__word" aria-hidden="true">
          {site.theme.split('').map((ch, i) => (
            <span key={i} className="hero__letter" style={{ '--d': `${i * 70}ms` }}>
              {ch}
            </span>
          ))}
        </span>
      </h1>
    </section>
  );
}
