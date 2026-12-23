import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Building2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { Reveal } from '../components/Reveal';
import { NotFoundPage } from './NotFoundPage';
import {
  SOLUTIONS,
  COMPANY,
  getWhatsAppUrl,
} from '../data/siteData';

export function SolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const solution = SOLUTIONS.find((item) => item.slug === slug);

  if (!solution) {
    return <NotFoundPage />;
  }

  const relatedSolutions = SOLUTIONS.filter((item) => item.slug !== solution.slug).slice(0, 3);

  return (
    <div className="bg-[#F7F8FA]">
      <PageHero
        title={solution.title}
        subtitle={solution.tagline}
        breadcrumbLabel={solution.shortTitle}
        parentBreadcrumb={{ label: 'Solutions', to: '/solutions' }}
        image={solution.image}
        imageAlt={solution.title}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/solutions"
            className="mb-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#10213B] transition-colors hover:text-[#D6A83C]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Solutions</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Details Column */}
            <div className="space-y-8 lg:col-span-8">
              <Reveal>
                <div className="overflow-hidden rounded-[24px] border border-[#10213B]/8 bg-white p-3 shadow-card">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="aspect-[16/9] w-full rounded-[16px] object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="rounded-[24px] border border-[#10213B]/8 bg-white p-7 shadow-card sm:p-9">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#D6A83C]">
                    System Overview
                  </span>
                  <h2 className="mt-2 text-[26px] font-extrabold text-[#081426] sm:text-[30px]">
                    Engineered for Everyday Security &amp; Reliability
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.78] text-[#657184]">
                    {solution.fullDescription}
                  </p>

                  <h3 className="mt-8 text-[19px] font-bold text-[#081426]">
                    Key Features &amp; Advantages
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {solution.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 rounded-xl bg-[#F7F8FA] p-3.5 text-[14px] text-[#101C2E]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A83C]" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-[24px] border border-[#10213B]/8 bg-white p-7 shadow-card sm:p-9">
                  <h3 className="text-[20px] font-bold text-[#081426]">
                    Technical Specifications
                  </h3>
                  <div className="mt-5 divide-y divide-[#10213B]/10">
                    {solution.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                      >
                        <span className="text-[13.5px] font-bold text-[#10213B]">
                          {spec.label}
                        </span>
                        <span className="text-[14px] text-[#657184] sm:col-span-2">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sidebar Column */}
            <aside className="space-y-6 lg:col-span-4">
              <Reveal delay={0.08}>
                <div className="rounded-[24px] bg-[#10213B] p-7 text-white shadow-card-hover">
                  <span className="inline-block h-[3px] w-9 rounded-full bg-[#D6A83C]" aria-hidden="true" />
                  <h3 className="mt-4 text-[21px] font-bold leading-snug">
                    Request a Quote for {solution.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/75">
                    Share your site opening size or requirements. Our team will
                    recommend the ideal system and pricing.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={getWhatsAppUrl(solution.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D6A83C] px-5 py-3.5 text-[14px] font-bold text-[#081426] transition-all hover:bg-[#F0CC75]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <a
                      href={COMPANY.phonePrimaryHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:border-[#F0CC75] hover:text-[#F0CC75]"
                    >
                      <Phone className="h-4 w-4 text-[#F0CC75]" />
                      <span>Call {COMPANY.phonePrimary}</span>
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[13.5px] font-bold text-[#10213B] transition-colors hover:bg-[#F7F8FA]"
                    >
                      <span>Schedule Site Visit</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="rounded-[24px] border border-[#10213B]/8 bg-white p-7 shadow-card">
                  <div className="flex items-center gap-2.5 text-[#10213B]">
                    <Building2 className="h-5 w-5 text-[#D6A83C]" />
                    <h3 className="text-[17px] font-bold">Ideal Applications</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {solution.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-center gap-2.5 text-[14px] text-[#657184]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D6A83C]" aria-hidden="true" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="overflow-hidden rounded-[24px] border border-[#10213B]/8 bg-white p-3 shadow-card">
                  <img
                    src={solution.secondaryImage}
                    alt={`${solution.title} installation example`}
                    className="aspect-[16/10] w-full rounded-[16px] object-cover"
                  />
                </div>
              </Reveal>
            </aside>
          </div>

          {/* Related Solutions */}
          <div className="mt-16 border-t border-[#10213B]/10 pt-14">
            <h2 className="text-[26px] font-extrabold text-[#081426]">
              Explore Other Solutions
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedSolutions.map((item) => (
                <Link
                  key={item.slug}
                  to={`/solutions/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#10213B]/8 bg-white p-3 shadow-card transition-all hover:-translate-y-1 hover:border-[#D6A83C]/50"
                >
                  <div className="overflow-hidden rounded-[14px] bg-[#10213B]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                    <div>
                      <div className="text-[16px] font-bold text-[#081426]">
                        {item.shortTitle}
                      </div>
                      <div className="text-[12.5px] text-[#657184]">
                        {item.tagline}
                      </div>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10213B] text-white group-hover:bg-[#D6A83C] group-hover:text-[#081426]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBanner whatsappMessage={solution.whatsappMessage} />
    </div>
  );
}
