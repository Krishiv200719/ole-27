/* Small decorative SVG motifs — block-print inspired. */

export function Booti({ className = '', color = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={color}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <ellipse key={r} cx="50" cy="24" rx="9" ry="20" transform={`rotate(${r} 50 50)`} opacity="0.92" />
        ))}
      </g>
      <circle cx="50" cy="50" r="11" fill="#F3E9D8" />
      <circle cx="50" cy="50" r="5" fill={color} />
    </svg>
  );
}

export function Star({ className = '', color = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        fill={color}
        d="M50 0 L58 34 L92 18 L66 44 L100 50 L66 56 L92 82 L58 66 L50 100 L42 66 L8 82 L34 56 L0 50 L34 44 L8 18 L42 34 Z"
      />
    </svg>
  );
}

export function Paisley({ className = '', color = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 100 140" aria-hidden="true">
      <path
        fill="none"
        stroke={color}
        strokeWidth="5"
        d="M50 132c-30 0-44-26-40-52C14 50 42 34 54 14c6-10 18-10 22 2 6 18-8 30-6 44 2 16 24 26 22 46-2 16-18 26-42 26z"
      />
      <path fill={color} d="M50 110c-14 0-22-12-20-24 2-14 16-22 24-34 6 12-2 22 0 32 2 12 12 26-4 26z" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={30 + i * 3} cy={128 - i * 22} r="3.4" fill={color} />
      ))}
    </svg>
  );
}

/** Block-print border strip, repeats horizontally via CSS background. */
export function BorderStrip({ className = '' }) {
  return <div className={`border-strip ${className}`} aria-hidden="true" />;
}
