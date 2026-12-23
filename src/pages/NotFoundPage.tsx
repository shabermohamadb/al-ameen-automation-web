import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FA]">
      <div className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <span className="inline-block h-[3px] w-12 rounded-full bg-[#D6A83C]" aria-hidden="true" />
            <h1 className="mt-4 text-[84px] font-extrabold leading-none tracking-[-0.04em] text-[#10213B] sm:text-[116px]">
              404
            </h1>
            <h2 className="mt-2 text-[28px] font-extrabold text-[#081426] sm:text-[34px]">
              Page Not Found
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-[1.7] text-[#657184] lg:mx-0">
              The page you are looking for might have been moved, renamed, or is
              temporarily unavailable. Let&apos;s get you back to the right entrance.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5 lg:justify-start">
              <Link
                to="/"
                className="group inline-flex items-center gap-2 rounded-full bg-[#10213B] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-all hover:bg-[#18385E]"
              >
                <span>Go Back Home</span>
                <ArrowRight className="h-4 w-4 text-[#F0CC75] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-[#10213B]/20 bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#10213B] transition-colors hover:border-[#D6A83C]"
              >
                <span>Browse Solutions</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[28px] border-[5px] border-white shadow-[0_26px_65px_-22px_rgba(16,33,59,0.28)]">
              <img
                src="/images/hero-shutter.jpg"
                alt="Automated rolling shutter entrance"
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#10213B]/35 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
