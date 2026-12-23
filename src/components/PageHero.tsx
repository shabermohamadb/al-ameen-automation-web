import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  image: string;
  imageAlt: string;
  parentBreadcrumb?: { label: string; to: string };
}

export function PageHero({
  title,
  subtitle,
  breadcrumbLabel,
  image,
  imageAlt,
  parentBreadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#10213B]">
      {/* Right-side architectural photo with diagonal blend matching reference board */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center lg:ml-auto lg:w-[58%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#081426] via-[#10213B]/95 to-[#10213B]/45 lg:via-[#10213B]/85 lg:to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Architectural diagonal ribbon accent */}
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0,0 L790,0 C710,95 660,185 600,280 L0,280 Z"
          fill="#10213B"
          opacity="0.92"
        />
        <path
          d="M790,0 C710,95 660,185 600,280 L612,280 C674,185 724,95 804,0 Z"
          fill="#D6A83C"
          opacity="0.55"
        />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <span className="inline-block h-[3px] w-10 rounded-full bg-[#D6A83C] mb-4" aria-hidden="true" />
          <h1 className="text-[36px] font-extrabold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[50px] leading-[1.08]">
            {title}
          </h1>
          <p className="mt-3 text-[16px] font-medium text-white/85 sm:text-[18px]">
            {subtitle}
          </p>

          <nav
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-white/70"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition-colors hover:text-[#F0CC75]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#D6A83C]" />
            {parentBreadcrumb && (
              <>
                <Link
                  to={parentBreadcrumb.to}
                  className="transition-colors hover:text-[#F0CC75]"
                >
                  {parentBreadcrumb.label}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#D6A83C]" />
              </>
            )}
            <span className="text-white font-semibold">{breadcrumbLabel}</span>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
