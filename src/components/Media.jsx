/**
 * Shows a real photo when `src` is set, otherwise a designed placeholder.
 * Photos are lazy-loaded. Edit sources in src/data/content.js.
 */
export default function Media({ src, alt = '', label = 'Photo placeholder', tone = 'rani', className = '', eager = false, position }) {
  if (src) {
    return (
      <img
        className={`media ${className}`}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
      />
    );
  }
  return (
    <div className={`media media--ph tone-${tone} ${className}`} role="img" aria-label={`${alt} (placeholder)`}>
      {label && (
        <span className="media__tag">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" strokeWidth="1.6"/><circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
          {label}
        </span>
      )}
    </div>
  );
}
