import { about } from '../data/content.js';
import Media from './Media.jsx';
import Ticker from './Ticker.jsx';
import { Booti } from './Motifs.jsx';

export default function About() {
  return (
    <>
      <Ticker />
      <section id="about" className="about section" aria-labelledby="about-title">
        <div className="container about__grid">
          <header className="about__head" data-reveal>
            <p className="kicker"><span>01</span> About OLÉ</p>
            <h2 id="about-title" className="display-serif">
              {about.heading.split(' to ')[0]} <em>to</em> {about.heading.split(' to ')[1]}
            </h2>
          </header>

          <div className="about__story" data-reveal>
            <p className="about__intro dropcap">{about.intro}</p>
            {about.body.map((p, i) => (
              <p key={i} className={p.startsWith('[') ? 'placeholder-text' : ''}>{p}</p>
            ))}
          </div>

          <figure className="about__figure" data-reveal>
            <div className="about__frame">
              <Media src={about.photo.src} alt={about.photo.alt} position={about.photo.position} label="Archive photo" tone="haldi" />
            </div>
            <Booti className="about__booti" color="#E0337A" />
            <figcaption className="mono">Archive — OLÉ</figcaption>
          </figure>

          <ol className="about__milestones">
            {about.milestones.map((m, i) => (
              <li key={m.title} data-reveal style={{ '--delay': `${i * 120}ms` }}>
                <span className="about__ms-tag mono">{m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
