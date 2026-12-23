import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { Reveal } from '../components/Reveal';
import { FeatureIcon } from '../components/ServiceIcon';
import {
  COMPANY_STATS,
  COMPANY_VALUES,
  ABOUT_ADVANTAGES,
} from '../data/siteData';

export function AboutPage() {
  return (
    <div className="bg-[#F7F8FA]">
      <PageHero
        title="About Us"
        subtitle="Innovation. Quality. Trust."
        breadcrumbLabel="About"
        image="/images/about-hq.jpg"
        imageAlt="Al Ameen Automation corporate headquarters facade"
      />

      {/* Who We Are */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
                <span>WHO WE ARE</span>
                <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
              </div>

              <h2 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#081426] sm:text-[40px]">
                Al Ameen Automation
              </h2>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#657184]">
                Al Ameen Automation is a trusted provider of rolling shutter
                manufacturing, automatic gate systems, boom barriers, retractable
                gates, access control, and architectural glass door fittings.
                Serving residential villas, commercial complexes, and industrial
                facilities across Salem and Tamil Nadu, we pair durable hardware
                with precision installation.
              </p>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#657184]">
                Every system we deliver is selected for weather resilience,
                smooth daily ergonomics, and strong perimeter security—backed by
                responsive local service teams and honest guidance.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_ADVANTAGES.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-2.5 text-[14px] font-semibold text-[#10213B]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D6A83C]" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/solutions"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#10213B] px-6 py-3.5 text-[14px] font-semibold text-white transition-all hover:bg-[#18385E]"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4 text-[#F0CC75] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#10213B]/20 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#10213B] transition-colors hover:border-[#D6A83C]"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.1}>
              <div className="relative">
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[24px] bg-[#10213B]/8"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[24px] border-4 border-white shadow-[0_24px_60px_-22px_rgba(16,33,59,0.28)]">
                  <img
                    src="/images/about-hq.jpg"
                    alt="Al Ameen Automation exterior facade with illuminated logo"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Stats Strip matching reference board */}
          <Reveal className="mt-16" delay={0.1}>
            <div className="rounded-[24px] border border-[#10213B]/8 bg-white px-6 py-9 shadow-card sm:px-10">
              <div className="grid grid-cols-1 divide-y divide-[#10213B]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {COMPANY_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center py-5 text-center sm:py-2"
                  >
                    <span className="font-heading tabular-nums text-[38px] font-bold tracking-[-0.03em] text-[#10213B] sm:text-[44px]">
                      {stat.value}
                    </span>
                    <span className="mt-1 h-[2px] w-10 rounded-full bg-[#D6A83C]" aria-hidden="true" />
                    <span className="mt-2.5 text-[14px] font-semibold text-[#657184]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-16 sm:py-20 border-y border-[#10213B]/6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#D6A83C]">
              Our Values
            </span>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#081426] sm:text-[38px]">
              Built on Trust, Driven by Innovation
            </h2>
            <p className="mt-3 text-[15px] text-[#657184]">
              Every installation reflects our commitment to structural durability,
              intelligent engineering, and attentive customer care.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.06}>
                <div className="group flex h-full flex-col items-center rounded-[22px] border border-[#10213B]/8 bg-[#F7F8FA] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A83C]/50 hover:bg-white hover:shadow-card-hover">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10213B] text-[#F0CC75] transition-transform duration-300 group-hover:scale-105">
                    <FeatureIcon iconKey={val.iconKey} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-bold text-[#081426]">
                    {val.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold text-[#D6A83C]">
                    {val.subtitle}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#657184]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        title="Let's Build a Safer &"
        highlight="Smarter Space"
        description="Speak with our engineering team for site assessment and tailored product recommendations."
      />
    </div>
  );
}
