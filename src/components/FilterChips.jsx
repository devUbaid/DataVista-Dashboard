/**
 * Filter chips component.
 */
export default function FilterChips({ chips, onRemove, className = "filterbar-chips" }) {
  if (!chips.length) return null;
  return (
    <div className={className}>
      {chips.map((c, i) => (
        <span className="fchip" key={`${c.key}-${c.value}-${i}`}>
          <span className="fchip-key">{c.label}:</span>&nbsp;{c.value}
          <button onClick={() => onRemove(c)} aria-label={`Remove ${c.value}`}>
            ×
          </button>
        </span>
      ))}
    </div>
  );
}
