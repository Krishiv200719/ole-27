import { useState } from 'react';
import { eventInfo } from '../data/content.js';

export default function EventInfo() {
  const [tab, setTab] = useState('All');
  const depts = eventInfo.departments;
  const shown = tab === 'All' ? depts : depts.filter((d) => d.name === tab);
  const total = depts.reduce((n, d) => n + d.events.length, 0);

  return (
    <section id="events" className="events section" aria-labelledby="events-title">
      <div className="container">
        <header className="events__head" data-reveal>
          <p className="kicker"><span>05</span> Event information</p>
          <h2 id="events-title" className="display-serif">
            {total} events, <em>four</em> departments.
          </h2>
        </header>

        <dl className="events__details" data-reveal>
          {eventInfo.details.map((d) => (
            <div key={d.label} className="events__detail">
              <dt className="mono">{d.label}</dt>
              <dd className={d.value.startsWith('[') ? 'placeholder-text' : ''}>{d.value}</dd>
            </div>
          ))}
        </dl>
        <p className="events__note">{eventInfo.note}</p>

        <div className="tabs" role="tablist" aria-label="Filter events by department">
          {['All', ...depts.map((d) => d.name)].map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              className={`tab ${tab === name ? 'is-active' : ''}`}
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="events__groups" role="tabpanel">
          {shown.map((d) => (
            <div key={d.name} className="dept" style={{ '--c': d.color }}>
              <h3 className="dept__title">
                <span className="dept__swatch" aria-hidden="true" />
                {d.name}
                <span className="mono dept__count">{String(d.events.length).padStart(2, '0')}</span>
              </h3>
              <ul className="dept__list">
                {d.events.map((ev, i) => (
                  <li key={ev.name} className="ticket">
                    <span className="ticket__no mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ticket__name">{ev.name}</span>
                    <a className="ticket__cta" href={ev.form} target="_blank" rel="noopener noreferrer" aria-label={`Register for ${ev.name} (opens Google Form in new tab)`}>
                      Register <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
