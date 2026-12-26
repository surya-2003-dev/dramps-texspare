import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS } from '../../utils/constants';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Dramps Texspare Mfg Co. home"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation (FR-02) */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface-muted text-navy font-semibold'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex md:items-center md:gap-3">
            <Button to="/contact" variant="accent" size="sm">
              Contact Us
            </Button>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy hover:bg-surface-muted md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-200 bg-white md:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium ${
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-ink-secondary hover:bg-surface-muted hover:text-navy'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-slate-100 pt-3">
                <Button to="/contact" variant="accent" className="w-full">
                  Contact Us
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
