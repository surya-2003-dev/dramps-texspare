import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-navy text-white hover:bg-navy-light border border-navy',
  accent: 'bg-gold text-navy hover:bg-gold-hover border border-gold font-semibold',
  secondary: 'bg-steel text-white hover:bg-steel-dark border border-steel',
  outline: 'bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-surface-muted',
  'outline-light': 'bg-transparent text-white border border-white/40 hover:bg-white/10 hover:border-white',
  ghost: 'bg-transparent text-navy hover:bg-surface-muted border border-transparent',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const classes = `${base} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
