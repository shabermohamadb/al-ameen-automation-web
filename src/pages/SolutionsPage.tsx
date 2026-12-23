import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { Reveal } from '../components/Reveal';
import { SOLUTIONS } from '../data/siteData';

const SOLUTION_HIGHLIGHTS = [
  'Premium Quality Products',
  'Professional Installation',
  'Reliable After-Sales Support',
  'Innovative Smart Controls',
];

export function SolutionsPage() {
  return (
    <div className="bg-[#F7F8FA]">
      <PageHero
        title="Our Solutions"
        subtitle="Automation Made Simple"
        breadcrumbLabel="Solutions"
        image="/images/about-barrier.jpg"
        imageAlt="Automated boom barrier and access control entrance"
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
              <span>SOLUTIONS PORTFOLIO</span>
              <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#081426] sm:text-[38px]">
              Comprehensive Automation Solutions
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#657184]">
              From shutters to smart access control — we provide end-to-end
              systems engineered for security, durability, and effortless
              comfort.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.slug} delay={idx * 0.05}>
                <Link
                  to={`/solutions/${sol.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#10213B]/8 bg-white p-3.5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A83C]/50 hover:shadow-card-hover"
                >
                  <div className="overflow-hidden rounded-[16px] bg-[#10213B]">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 px-2 pb-2 pt-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D6A83C]">
                        {sol.tagline}
                      </span>
                      <h3 className="mt-1 text-[18px] font-bold text-[#081426] group-hover:text-[#18385E]">
                        {sol.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.62] text-[#657184]">
                        {sol.shortDescription}
                      </p>
                    </div>
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10213B] text-white transition-all duration-200 group-hover:bg-[#D6A83C] group-hover:text-[#081426]">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Why Choose Our Solutions? dark navy band matching reference board */}
          <Reveal className="mt-16">
            <div className="relative overflow-hidden rounded-[26px] bg-[#10213B] shadow-[0_24px_60px_-22px_rgba(8,20,38,0.45)]">
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="p-8 sm:p-12 lg:col-span-7">
                  <span className="inline-block h-[3px] w-10 rounded-full bg-[#D6A83C]" aria-hidden="true" />
                  <h2 className="mt-4 text-[28px] font-extrabold tracking-[-0.02em] text-white sm:text-[34px]">
                    Why Choose Our Solutions?
                  </h2>
                  <p className="mt-3 max-w-xl text-[14.5px] leading-[1.7] text-white/75">
                    Every installation is customized to match your site
                    dimensions, daily traffic load, and architectural aesthetic—
                    ensuring lasting safety and effortless control.
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {SOLUTION_HIGHLIGHTS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-[14.5px] font-semibold text-white"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F0CC75]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D6A83C] px-6 py-3.5 text-[14px] font-bold text-[#081426] transition-all hover:bg-[#F0CC75]"
                    >
                      <span>Request Free Site Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="relative h-full lg:col-span-5">
                  <img
                    src="/images/sol-access-control.jpg"
                    alt="Smart biometric keypad access control terminal"
                    className="h-64 w-full object-cover lg:h-full lg:min-h-[360px]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10213B] via-[#10213B]/20 to-transparent lg:block hidden"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCtaBanner />
    </div>
  );
}
