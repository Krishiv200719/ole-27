import { contacts, emails } from '../data/content.js';

const fmt = (p) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

export default function Contact() {
  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="container">
        <header className="contact__head" data-reveal>
          <p className="kicker kicker--light"><span>06</span> Contact</p>
          <h2 id="contact-title" className="display-serif display-serif--light">
            Get <em>in</em> touch.
          </h2>
        </header>

        <ul className="contact__people">
          {contacts.map((c, i) => (
            <li key={c.phone} className="person" data-reveal style={{ '--delay': `${i * 90}ms` }}>
              <span className="person__reel" aria-hidden="true" />
              <h3 className="person__name">{c.name}</h3>
              <a className="person__phone" href={`tel:+91${c.phone}`}>
                <span className="mono">Call</span> {fmt(c.phone)}
              </a>
            </li>
          ))}
        </ul>

        <div className="contact__mail" data-reveal>
          <p className="mono contact__mail-label">Write to us</p>
          <ul>
            {emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`}>{e}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
