import { VERIFIED_COMPANY } from '../../utils/constants';

/**
 * Official Dramps Texspare Mfg Co. logo mark.
 */
export function BrandLogo({ inverted = false }) {
  const logoSrc = `${import.meta.env.BASE_URL}logo/dramps-logo.jpg`;

  return (
    <span className="inline-flex items-center gap-3">
      <img
        src={logoSrc}
        alt="Dramps Texspare Mfg Co. logo"
        className={`h-11 w-11 shrink-0 rounded-full bg-white object-cover ${
          inverted ? 'ring-2 ring-gold/60' : 'ring-1 ring-slate-200'
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-base font-bold tracking-[0.06em] sm:text-lg ${
            inverted ? 'text-white' : 'text-navy'
          }`}
        >
          {VERIFIED_COMPANY.shortName}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.16em] ${
            inverted ? 'text-gold' : 'text-steel'
          }`}
        >
          {VERIFIED_COMPANY.subtitle}
        </span>
      </span>
    </span>
  );
}
