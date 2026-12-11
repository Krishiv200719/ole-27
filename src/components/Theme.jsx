import { theme, site } from '../data/content.js';
import Media from './Media.jsx';

export default function Theme() {
  return (
    <section id="theme" className="theme section" aria-labelledby="theme-title">
      <div className="theme__ghost" aria-hidden="true">{theme.title}</div>

      <div className="container theme__grid">
        <header className="theme__head" data-reveal>
          <p className="kicker kicker--light"><span>02</span> The {site.year} theme</p>
          <h2 id="theme-title" className="theme__title">
            <span className="theme__title-dyed">{theme.title}</span>
          </h2>
          <p className="theme__gloss">
            <span lang="hi" className="theme__deva">{site.themeDevanagari}</span>
            <span className="mono">{theme.gloss}</span>
          </p>
        </header>

        <div className="theme__text" data-reveal>
          {theme.placeholder && <p className="theme__flag mono">Original theme write-up — to be added</p>}
          {theme.writeUp.map((p, i) => (
            <p key={i} className={p.startsWith('[') ? 'placeholder-text placeholder-text--light' : ''}>{p}</p>
          ))}
        </div>

        <div className="theme__collage" data-reveal>
          {theme.photos.map((ph, i) => (
            <div key={i} className={`theme__photo theme__photo--${i + 1}`}>
              <Media src={ph.src} alt={ph.alt} position={ph.position} label={`Theme photo ${i + 1}`} tone={['rani', 'haldi', 'leaf'][i % 3]} />
            </div>
          ))}
        </div>
      </div>

      {/* Hanging dyed-fabric strips */}
      <div className="dyes" role="list" aria-label="Dye colours of Rangrez">
        {theme.dyes.map((d, i) => (
          <div
            key={d.name}
            role="listitem"
            className={`dye pat-${d.pattern}`}
            style={{
              '--c': d.color,
              '--i': i,
              ...(d.image && { backgroundImage: `url(${d.image})`, backgroundSize: 'cover', backgroundPosition: d.position || 'center' }),
            }}
          >
            <span className="dye__name mono">{d.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
