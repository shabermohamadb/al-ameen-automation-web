import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY } from '../data/siteData';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
];

export function Footer() {
  return (
    <footer className="relative bg-[#081426] text-white overflow-hidden">
      {/* Decorative top boundary with subtle gold wave hairline */}
      <div className="relative h-6 w-full bg-gradient-to-b from-[#10213B] to-[#081426]">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="pointer-events-none block h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0,48 L0,20 C280,-8 560,42 860,18 C1140,-4 1320,16 1440,8 L1440,48 Z"
            fill="#081426"
          />
          <path
            d="M0,20 C280,-8 560,42 860,18 C1140,-4 1320,16 1440,8"
            fill="none"
            stroke="#D6A83C"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Subtle curved navy highlight in bottom-right */}
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-96 rounded-full bg-[#18385E]/35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 pb-8 pt-8 sm:px-6 lg:px-8">
        {/* Top Row: Logo | Navigation | Social Icons */}
        <div className="flex flex-col items-center justify-between gap-8 pb-10 lg:flex-row">
          <BrandLogo variant="light" />

          <nav
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            aria-label="Footer Navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[13.5px] font-medium text-white/80 transition-colors hover:text-[#F0CC75]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Al Ameen Automation on ${label}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition-all duration-200 hover:border-[#D6A83C] hover:bg-[#D6A83C] hover:text-[#081426]"
              >
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Divider & Copyright / Brand Values */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-[12.5px] text-white/65 sm:flex-row">
          <p>
            © {COMPANY.year} {COMPANY.name}. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2 font-medium tracking-[0.04em] text-white/75">
            {COMPANY.footerValues.map((val, idx) => (
              <span key={val} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="h-1 w-1 rounded-full bg-[#D6A83C]" aria-hidden="true" />}
                <span>{val}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
