export function Badge({ children, variant = 'neutral', className = '' }) {
  const styles = {
    neutral: 'bg-surface-subtle text-ink-secondary',
    navy: 'bg-navy text-white',
    steel: 'bg-steel/10 text-steel',
    gold: 'bg-gold-soft text-navy border border-gold/40',
  };

  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${
        styles[variant] || styles.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
