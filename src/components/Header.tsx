import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY, SOLUTIONS } from '../data/siteData';
import { SolutionIcon } from './ServiceIcon';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions', hasDropdown: true },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileSolutionsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSolutionsActive = location.pathname.startsWith('/solutions');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(16,33,59,0.14)] border-b border-[#10213B]/8'
          : 'bg-white/95 border-b border-[#10213B]/6'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Original Logo */}
        <BrandLogo variant="dark" />

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={`group inline-flex items-center gap-1 py-2 text-[14px] font-semibold tracking-[0.01em] transition-colors ${
                      isSolutionsActive
                        ? 'text-[#10213B]'
                        : 'text-[#4B586B] hover:text-[#10213B]'
                    }`}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        className={`absolute -bottom-[6px] left-0 h-[2px] rounded-full bg-[#D6A83C] transition-all duration-300 ${
                          isSolutionsActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#D6A83C]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-3"
                        role="menu"
                      >
                        <div className="rounded-2xl border border-[#10213B]/8 bg-white p-3 shadow-[0_22px_50px_-18px_rgba(16,33,59,0.22)]">
                          <div className="grid grid-cols-2 gap-1.5">
                            {SOLUTIONS.map((sol) => (
                              <Link
                                key={sol.slug}
                                to={`/solutions/${sol.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F7F8FA]"
                                role="menuitem"
                              >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10213B]/5 text-[#10213B] transition-colors group-hover:bg-[#10213B] group-hover:text-[#F0CC75]">
                                  <SolutionIcon iconKey={sol.iconKey} className="h-[18px] w-[18px]" />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[13.5px] font-semibold text-[#10213B] group-hover:text-[#18385E]">
                                    {sol.shortTitle}
                                  </div>
                                  <div className="mt-0.5 text-[12px] text-[#657184]">
                                    {sol.tagline}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 flex items-center justify-between border-t border-[#10213B]/8 px-3 pt-2.5">
                            <span className="text-[12px] font-medium text-[#657184]">
                              Complete residential, commercial &amp; industrial systems
                            </span>
                            <Link
                              to="/solutions"
                              className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#10213B] hover:text-[#D6A83C] transition-colors"
                            >
                              View All
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[14px] font-semibold tracking-[0.01em] transition-colors ${
                    isActive ? 'text-[#10213B]' : 'text-[#4B586B] hover:text-[#10213B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute bottom-[2px] left-0 h-[2px] rounded-full bg-[#D6A83C] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Phone Pill + Gold Get a Quote CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={COMPANY.phonePrimaryHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#10213B] px-4 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#18385E] hover:shadow-md"
          >
            <Phone className="h-3.5 w-3.5 text-[#F0CC75]" />
            <span className="tabular-nums tracking-[0.03em]">{COMPANY.phonePrimary}</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D6A83C] px-4 py-2.5 text-[13px] font-bold text-[#081426] transition-all duration-200 hover:bg-[#F0CC75] hover:shadow-md"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#10213B]/10 text-[#10213B] transition-colors hover:bg-[#F7F8FA] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#10213B]/8 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-[1320px] px-4 py-5 sm:px-6">
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isActive ? 'bg-[#10213B]/5 text-[#10213B]' : 'text-[#4B586B] hover:bg-[#F7F8FA]'
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isActive ? 'bg-[#10213B]/5 text-[#10213B]' : 'text-[#4B586B] hover:bg-[#F7F8FA]'
                    }`
                  }
                >
                  About
                </NavLink>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileSolutionsOpen((v) => !v)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isSolutionsActive ? 'bg-[#10213B]/5 text-[#10213B]' : 'text-[#4B586B] hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileSolutionsOpen ? 'rotate-180 text-[#D6A83C]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileSolutionsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-4"
                      >
                        <div className="mt-1 flex flex-col gap-0.5 border-l-2 border-[#D6A83C]/40 pl-3 pb-2">
                          <Link
                            to="/solutions"
                            className="rounded-lg px-3 py-2 text-[14px] font-semibold text-[#10213B] hover:bg-[#F7F8FA]"
                          >
                            All Solutions
                          </Link>
                          {SOLUTIONS.map((sol) => (
                            <Link
                              key={sol.slug}
                              to={`/solutions/${sol.slug}`}
                              className="rounded-lg px-3 py-2 text-[14px] text-[#657184] hover:bg-[#F7F8FA] hover:text-[#10213B]"
                            >
                              {sol.shortTitle}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <NavLink
                  to="/projects"
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isActive ? 'bg-[#10213B]/5 text-[#10213B]' : 'text-[#4B586B] hover:bg-[#F7F8FA]'
                    }`
                  }
                >
                  Projects
                </NavLink>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      isActive ? 'bg-[#10213B]/5 text-[#10213B]' : 'text-[#4B586B] hover:bg-[#F7F8FA]'
                    }`
                  }
                >
                  Contact
                </NavLink>
              </nav>

              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#10213B]/8 pt-5 sm:flex-row">
                <a
                  href={COMPANY.phonePrimaryHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#10213B] px-5 py-3 text-[14px] font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[#F0CC75]" />
                  <span>{COMPANY.phonePrimary}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#D6A83C] px-5 py-3 text-[14px] font-bold text-[#081426]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
