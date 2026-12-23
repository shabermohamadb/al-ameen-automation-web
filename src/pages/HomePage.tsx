import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
} from 'lucide-react';
import {
  COMPANY,
  SOLUTIONS,
  PROJECTS,
  ABOUT_ADVANTAGES,
  WHY_CHOOSE_US,
} from '../data/siteData';
import { SolutionIcon, FeatureIcon } from '../components/ServiceIcon';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const [projectStart, setProjectStart] = useState(0);
  const visibleCount = 4;
  const maxStart = Math.max(0, PROJECTS.length - visibleCount);

  const handlePrev = () => {
    setProjectStart((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setProjectStart((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#F7F8FA]">
      {/* SECTION 01 — HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F7F8FA] to-[#EDF1F7]">
        {/* Subtle decorative curved hairline on top-left echoing reference */}
        <svg
          viewBox="0 0 280 280"
          fill="none"
          className="pointer-events-none absolute -left-16 -top-8 hidden h-64 w-64 opacity-25 lg:block"
          aria-hidden="true"
        >
          <path
            d="M40 260C40 120 140 20 260 20"
            stroke="#10213B"
            strokeWidth="1.2"
          />
          <path
            d="M15 260C15 100 125 -10 260 -10"
            stroke="#D6A83C"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 pb-16 pt-10 lg:min-h-[600px] lg:grid-cols-12 lg:gap-0 lg:pb-24 lg:pt-12">
            {/* Left Column: Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 lg:col-span-6 lg:pr-10"
            >
              <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/80 sm:text-[12px]">
                <span>{COMPANY.heroEyebrow}</span>
                <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
              </div>

              <h1 className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#081426] sm:text-[46px] xl:text-[54px]">
                Intelligent
                <br />
                Automation.
                <span className="mt-1.5 block text-[#18385E]">
                  Secure Every Entry.
                </span>
              </h1>

              <p className="mt-5 text-[17px] font-bold text-[#10213B] sm:text-[19px]">
                Smart Access Solutions for Modern Spaces
              </p>

              <p className="mt-3 max-w-[470px] text-[15px] leading-[1.68] text-[#657184] sm:text-[15.5px]">
                Discover reliable and advanced automation solutions designed to
                improve security, convenience and access control for residential,
                commercial and industrial spaces.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/solutions"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#10213B] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(16,33,59,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#18385E]"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4 text-[#F0CC75] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#10213B]/18 bg-white/85 px-6 py-3.5 text-[14.5px] font-semibold text-[#10213B] transition-all duration-200 hover:border-[#D6A83C] hover:bg-white"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#10213B]/20 text-[#10213B] transition-colors group-hover:border-[#D6A83C] group-hover:text-[#D6A83C]">
                    <Phone className="h-3 w-3" />
                  </span>
                  <span>Talk to Our Team</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Architectural Hero Image (Mobile/Tablet stacked clean card) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:hidden"
            >
              <div className="overflow-hidden rounded-[24px] shadow-[0_24px_60px_-20px_rgba(16,33,59,0.28)] ring-1 ring-[#10213B]/10">
                <img
                  src="/images/hero-shutter.jpg"
                  alt="Modern residence featuring an automated matte black rolling shutter with warm soffit lighting"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Desktop Full-Bleed Right Architectural Photo with Diagonal Curved Transition */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[53%]"
        >
          {/* Photo clipped on a crisp architectural diagonal matching the SVG ribbon */}
          <div
            className="relative h-full w-full overflow-hidden"
            style={{
              clipPath: 'polygon(14% 0%, 100% 0%, 100% 100%, 2% 100%)',
            }}
          >
            <img
              src="/images/hero-shutter.jpg"
              alt="Modern architectural entrance with matte-black automatic rolling shutter and warm recessed lighting"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#081426]/35 via-transparent to-[#10213B]/10"
              aria-hidden="true"
            />
          </div>

          {/* Perfectly aligned Navy & Gold angled accent ribbon on the exact polygon edge */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            <polygon points="10.2,0 14.5,0 2.5,100 0,100" fill="#10213B" />
            <polygon points="9.4,0 10.3,0 0,100 -0.6,100" fill="#D6A83C" />
          </svg>
        </motion.div>
      </section>

      {/* SECTION 02 — SERVICES STRIP */}
      <section className="relative z-30 -mt-8 pb-10 sm:-mt-11 lg:pb-16">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <Reveal y={14}>
            <div className="shadow-strip rounded-[22px] border border-[#10213B]/6 bg-white p-2 sm:p-3">
              <div className="no-scrollbar flex overflow-x-auto lg:grid lg:grid-cols-6 lg:overflow-visible">
                {SOLUTIONS.map((service, index) => (
                  <Link
                    key={service.slug}
                    to={`/solutions/${service.slug}`}
                    className={`group relative flex min-w-[148px] flex-1 flex-col items-center justify-center rounded-xl px-4 py-4 text-center transition-all duration-200 hover:bg-[#F7F8FA] lg:min-w-0 ${
                      index > 0 ? 'lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-11 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-[#10213B]/10' : ''
                    }`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl text-[#10213B] transition-all duration-200 group-hover:scale-105 group-hover:text-[#D6A83C]">
                      <SolutionIcon iconKey={service.iconKey} className="h-7 w-7" strokeWidth={1.45} />
                    </span>
                    <span className="mt-2.5 text-[12.5px] font-semibold leading-snug text-[#101C2E] transition-colors group-hover:text-[#18385E]">
                      {service.shortTitle}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — ABOUT PREVIEW */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left: Three Overlapping Rounded Photographs */}
            <Reveal className="relative lg:col-span-5" y={20}>
              <div className="relative mx-auto max-w-[520px] pb-12 pt-4">
                {/* Architectural Navy Accent Block */}
                <div
                  className="pointer-events-none absolute -left-3 bottom-16 top-10 w-[72%] -rotate-3 rounded-[28px] bg-[#10213B]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute left-10 -top-1 h-16 w-40 rounded-2xl bg-[#18385E]/15"
                  aria-hidden="true"
                />

                {/* Main Primary Image (Al Ameen HQ facade) */}
                <div className="relative z-10 overflow-hidden rounded-[22px] border-[5px] border-white bg-[#10213B] shadow-[0_24px_55px_-20px_rgba(16,33,59,0.3)]">
                  <img
                    src="/images/about-hq.jpg"
                    alt="Al Ameen Automation modern corporate facade with illuminated gold logo"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>

                {/* Overlapping Secondary Image 1 (Bottom-right boom barrier) */}
                <div className="relative z-20 -mt-20 ml-auto mr-0 w-[56%] overflow-hidden rounded-[18px] border-[5px] border-white bg-white shadow-[0_18px_40px_-14px_rgba(16,33,59,0.28)] sm:-mt-24 sm:w-[54%]">
                  <img
                    src="/images/about-barrier.jpg"
                    alt="Automated boom barrier securing a commercial driveway"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>

                {/* Overlapping Secondary Image 2 (Bottom-left industrial shutters accent) */}
                <div className="absolute bottom-2 left-2 z-20 hidden w-[40%] overflow-hidden rounded-[16px] border-[4px] border-white bg-white shadow-[0_16px_34px_-12px_rgba(16,33,59,0.26)] sm:block">
                  <img
                    src="/images/industrial-shutters.jpg"
                    alt="Multi-bay industrial motorized rolling shutter installation"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                {/* Subtle Gold accent bar */}
                <div
                  className="pointer-events-none absolute -bottom-1 right-6 h-1.5 w-20 rounded-full bg-[#D6A83C]"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            {/* Middle & Right: Content + 4 Advantages */}
            <div className="lg:col-span-7 lg:pl-6">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
                <Reveal className="md:col-span-7" delay={0.08}>
                  <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
                    <span>ABOUT AL AMEEN AUTOMATION</span>
                    <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
                  </div>

                  <h2 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#081426] sm:text-[38px]">
                    Your Trusted
                    <span className="block text-[#18385E]">
                      Automation Partner
                    </span>
                  </h2>

                  <p className="mt-4 text-[14.5px] leading-[1.72] text-[#657184]">
                    Al Ameen Automation delivers advanced automation and access
                    control solutions designed to make residential, commercial and
                    industrial environments safer, smarter and more convenient. We
                    focus on dependable products, professional installation and
                    customer satisfaction.
                  </p>

                  <div className="mt-7">
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#10213B] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(16,33,59,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#18385E]"
                    >
                      <span>Discover Our Company</span>
                      <ArrowRight className="h-4 w-4 text-[#F0CC75] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>

                {/* Vertical 4 Advantages list with separator line matching reference */}
                <Reveal
                  className="md:col-span-5 md:border-l md:border-[#10213B]/12 md:pl-7"
                  delay={0.14}
                >
                  <ul className="space-y-5">
                    {ABOUT_ADVANTAGES.map((adv) => (
                      <li key={adv.title} className="group flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#10213B]/10 bg-white text-[#10213B] shadow-xs transition-all duration-200 group-hover:border-[#D6A83C]/60 group-hover:text-[#D6A83C]">
                          <FeatureIcon iconKey={adv.iconKey} className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="text-[14px] font-bold leading-snug text-[#101C2E]">
                            {adv.title}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR SOLUTIONS */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-y border-[#10213B]/6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
                <span>OUR SOLUTIONS</span>
                <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#081426] sm:text-[38px]">
                Complete Automation Solutions
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#657184]">
                From intelligent entry systems to advanced security solutions,
                discover technology designed around your needs.
              </p>
            </div>

            <Link
              to="/solutions"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#10213B]/20 px-5 py-2.5 text-[13.5px] font-semibold text-[#10213B] transition-all duration-200 hover:border-[#10213B] hover:bg-[#10213B] hover:text-white"
            >
              <span>View All Solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.slug} delay={idx * 0.05}>
                <Link
                  to={`/solutions/${sol.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#10213B]/8 bg-[#F7F8FA] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A83C]/45 hover:bg-white hover:shadow-[0_22px_45px_-20px_rgba(16,33,59,0.2)]"
                >
                  <div className="relative overflow-hidden rounded-[16px] bg-[#10213B]">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#081426]/80 px-3 py-1 text-[11px] font-semibold text-[#F0CC75] backdrop-blur-xs">
                      {sol.tagline}
                    </span>
                  </div>

                  <div className="flex flex-1 items-start justify-between gap-4 px-2 pb-2 pt-4">
                    <div>
                      <h3 className="text-[17px] font-bold text-[#081426] transition-colors group-hover:text-[#18385E]">
                        {sol.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#657184]">
                        {sol.shortDescription}
                      </p>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10213B] text-white transition-all duration-200 group-hover:bg-[#D6A83C] group-hover:text-[#081426]">
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR PROJECTS CAROUSEL */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Intro Column */}
            <Reveal className="lg:col-span-3">
              <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
                <span>OUR PROJECTS</span>
                <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
              </div>

              <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#081426] sm:text-[34px]">
                Trusted by Businesses &amp; Homes
              </h2>

              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#657184]">
                From commercial complexes to modern homes, our solutions are
                built to last.
              </p>

              <div className="mt-6">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#10213B]/30 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#10213B] transition-all duration-200 hover:border-[#10213B] hover:bg-[#10213B] hover:text-white"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>

            {/* Right 4-Card Carousel Column */}
            <div className="lg:col-span-9">
              <div className="overflow-hidden">
                <motion.div
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
                  key={projectStart}
                  initial={{ opacity: 0.35, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PROJECTS.slice(projectStart, projectStart + visibleCount).map(
                    (project) => (
                      <Link
                        key={project.id}
                        to="/projects"
                        className="group relative overflow-hidden rounded-[20px] bg-[#10213B] shadow-card"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="aspect-[4/3.6] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-[#081426]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F0CC75]">
                            {project.category}
                          </span>
                          <h3 className="mt-1 text-[14px] font-bold leading-snug text-white">
                            {project.title}
                          </h3>
                        </div>
                      </Link>
                    )
                  )}
                </motion.div>
              </div>

              {/* Carousel Navigation Arrows */}
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: maxStart + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setProjectStart(idx)}
                      aria-label={`Show project slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === projectStart
                          ? 'w-7 bg-[#D6A83C]'
                          : 'w-2 bg-[#10213B]/20 hover:bg-[#10213B]/40'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous projects"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10213B] text-white transition-all duration-200 hover:bg-[#D6A83C] hover:text-[#081426]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next projects"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10213B] text-white transition-all duration-200 hover:bg-[#D6A83C] hover:text-[#081426]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHY CHOOSE US (Dark Navy Rounded Bar) */}
      <section className="pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="navy-gradient rounded-[22px] px-6 py-9 shadow-[0_22px_50px_-20px_rgba(8,20,38,0.45)] sm:px-10 lg:px-12 lg:py-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-3 lg:border-r lg:border-white/15 lg:pr-6">
                  <h2 className="text-[21px] font-bold leading-snug text-white sm:text-[22px]">
                    Why Choose
                    <span className="block text-[#F0CC75]">
                      Al Ameen Automation?
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-9 lg:gap-4 lg:pl-4">
                  {WHY_CHOOSE_US.map((item) => (
                    <div
                      key={item.title}
                      className="group flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F0CC75] transition-colors duration-200 group-hover:border-[#D6A83C] group-hover:bg-[#D6A83C]/15">
                        <FeatureIcon iconKey={item.iconKey} className="h-6 w-6" />
                      </span>
                      <span className="text-[13.5px] font-semibold leading-snug text-white/95 sm:text-[14px]">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 07 — CONTACT CTA BANNER */}
      <ContactCtaBanner />
    </div>
  );
}
