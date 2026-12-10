import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/navigation';
import { profileData } from '../data/profile';
import { useScrollProgress } from '../hooks/useScrollProgress';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress();
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll & support Escape when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B1020]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65)]'
            : 'bg-[#0B1020]/70 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Identity */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label={`${profileData.name} — Home`}
          >
            <img
              src={profileData.portrait.imageSrc}
              alt={profileData.portrait.alt}
              className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full object-cover object-[50%_20%] border border-[#3985F6]/50 ring-1 ring-white/15 bg-[#101827] transition-all duration-300 group-hover:border-[#8AB8FF] group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[-0.015em] text-[#F5F6F8] transition-colors group-hover:text-[#8AB8FF]">
                {profileData.name}
              </span>
              <span className="hidden sm:block font-mono-label text-[10px] text-[#929EAF]">
                CSE · Data Science
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                    isActive
                      ? 'text-white'
                      : 'text-[#929EAF] hover:text-[#F5F6F8]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/12"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#3985F6]"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F5F6F8] transition-colors hover:border-[#8AB8FF]/40 hover:bg-white/[0.08] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Scroll Progress Hairline */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-[#3985F6] to-[#8AB8FF] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer rendered outside header backdrop-filter containing block */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[66px] sm:top-[74px] bottom-0 z-40 bg-[#0B1020]/98 backdrop-blur-xl border-t border-white/10 px-6 py-8 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2.5">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.25 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium border transition-colors ${
                        isActive
                          ? 'border-[#3985F6]/40 bg-[#3985F6]/12 text-white'
                          : 'border-white/[0.06] bg-white/[0.02] text-[#929EAF] hover:text-white hover:border-white/15'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-label text-xs text-[#8AB8FF]/75">
                      0{idx + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono-label text-xs text-[#929EAF]">
                Direct Contact
              </p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="mt-2 inline-block text-sm font-medium text-[#8AB8FF] hover:text-white"
              >
                {profileData.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
