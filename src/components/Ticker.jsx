import { eventInfo } from '../data/content.js';

/** Retro marquee band listing the departments. */
export default function Ticker({ tone = 'maroon' }) {
  const items = [...eventInfo.departments.map((d) => d.name), 'OLÉ 2027', 'Rangrez'];
  const row = [...items, ...items];
  return (
    <div className={`ticker ticker--${tone}`} aria-hidden="true">
      <div className="ticker__track">
        {row.map((t, i) => (
          <span key={i} className="ticker__item">
            {t} <span className="ticker__sep">✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}
