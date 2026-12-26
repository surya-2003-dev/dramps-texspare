export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${
            isDark ? 'text-gold' : 'text-steel'
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-[2px] w-5 ${isDark ? 'bg-gold' : 'bg-gold'}`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2rem] ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? 'text-slate-200' : 'text-ink-secondary'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
