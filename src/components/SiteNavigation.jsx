import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export const SiteNavigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Floating Contained Neo-Brutalist Navbar */}
      <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">
        <nav
          className="bg-[var(--background)] px-3.5 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 brutal-border brutal-shadow-md"
          style={{
            border: '3px solid #000',
            boxShadow: '5px 5px 0 #000',
            borderRadius: '2px',
          }}
          aria-label="Main Navigation"
        >
          {/* ─── LEFT: BRAND & IDENTITY ─── */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label="Nil Lad Home"
            >
              {/* Square Icon Badge */}
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 bg-[var(--coral)] flex items-center justify-center font-display font-black text-base sm:text-lg border-2 border-black group-hover:translate-x-[1px] group-hover:translate-y-[1px] transition-transform"
                style={{ borderRadius: 0 }}
              >
                NL
              </div>

              {/* Title & Role */}
              <div className="flex flex-col">
                <span className="font-display font-black text-sm sm:text-base leading-none tracking-tight">
                  NIL LAD
                </span>
                <span className="font-mono text-[0.62rem] sm:text-[0.68rem] font-bold opacity-60 tracking-wider mt-0.5 uppercase">
                  {profile.headline}
                </span>
              </div>
            </Link>

            {/* Student ID / Enrollment Badge */}
            <div
              className="hidden lg:inline-flex items-center gap-1.5 bg-[var(--yellow)] px-2.5 py-1 text-[0.7rem] font-mono font-bold border-2 border-black shadow-[2px_2px_0_#000]"
              style={{ borderRadius: 0 }}
            >
              <span className="w-1.5 h-1.5 bg-[var(--coral)] border border-black inline-block" />
              24AIML020
            </div>
          </div>

          {/* ─── CENTER: NAV LINKS (DESKTOP) ─── */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map(({ to, label }) => {
              const isActive =
                to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(to);

              return (
                <Link
                  key={to}
                  to={to}
                  style={{
                    borderRadius: 0,
                    color: '#000000',
                    ...(isActive
                      ? {
                          backgroundColor: '#FFD23F',
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0 #000000',
                        }
                      : {}),
                  }}
                  className={`px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 border-2 ${
                    isActive
                      ? 'border-black'
                      : 'bg-transparent border-transparent hover:border-black hover:bg-[rgba(255,210,63,0.35)]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* ─── RIGHT: ACTIONS & BADGES ─── */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick Action CTA Button */}
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 bg-[var(--coral)] text-black font-mono text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#000] transition-all"
              style={{ borderRadius: 0 }}
            >
              Get In Touch
            </Link>

            {/* Status / Quick Indicator Box */}
            <div
              title="CHARUSAT AIML Engineer • Open to Opportunities"
              className="hidden sm:flex w-8 h-8 bg-[var(--yellow)] items-center justify-center border-2 border-black shadow-[2px_2px_0_#000] font-mono text-xs font-bold select-none"
              style={{ borderRadius: 0 }}
            >
              ⚡
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className="md:hidden p-1.5 sm:p-2 bg-[var(--yellow)] border-2 border-black shadow-[2px_2px_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              style={{ borderRadius: 0 }}
            >
              {mobileOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* ─── MOBILE DRAWER (NEO-BRUTALIST) ─── */}
        {mobileOpen && (
          <div
            className="md:hidden mt-2 p-4 bg-[var(--background)] border-3 border-black shadow-[4px_4px_0_#000] flex flex-col gap-2"
            style={{ border: '3px solid #000' }}
          >
            <div className="flex items-center justify-between pb-2 mb-1 border-b-2 border-black">
              <span className="font-mono text-xs font-bold opacity-60">NAVIGATION</span>
              <span className="bg-[var(--yellow)] px-2 py-0.5 font-mono text-[0.65rem] font-bold border border-black">
                24AIML020
              </span>
            </div>

            {navLinks.map(({ to, label }) => {
              const isActive =
                to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(to);

              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    borderRadius: 0,
                    color: '#000000',
                    ...(isActive
                      ? {
                          backgroundColor: '#FFD23F',
                          border: '2px solid #000000',
                          boxShadow: '2px 2px 0 #000000',
                        }
                      : {}),
                  }}
                  className={`px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all ${
                    isActive
                      ? 'border-black font-black'
                      : 'bg-[var(--background)] hover:bg-[var(--yellow)]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center px-4 py-2 bg-[var(--coral)] text-black font-mono text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000]"
              style={{ borderRadius: 0 }}
            >
              Get In Touch →
            </Link>
          </div>
        )}
      </header>
    </>
  );
};
