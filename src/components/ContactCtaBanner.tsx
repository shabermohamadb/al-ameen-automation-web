import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { COMPANY, getWhatsAppUrl } from '../data/siteData';
import { Reveal } from './Reveal';

interface ContactCtaBannerProps {
  title?: string;
  highlight?: string;
  description?: string;
  whatsappMessage?: string;
}

export function ContactCtaBanner({
  title = "Let's Automate",
  highlight = 'Together',
  description = 'Get in touch with us for reliable, tailored automation and security solutions.',
  whatsappMessage,
}: ContactCtaBannerProps) {
  return (
    <section className="relative bg-[#F7F8FA] pt-8">
      <Reveal>
        <div className="relative overflow-hidden bg-[#10213B]">
          {/* Curved top edge mimicking reference dark wave banner */}
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -top-px left-0 z-10 h-9 w-full text-[#F7F8FA] sm:h-14"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1440,0 L1440,28 C1180,68 920,62 660,26 C400,-8 180,8 0,48 Z"
              fill="#F7F8FA"
            />
          </svg>

          {/* Right architectural photo backdrop with strong dark navy overlay for readability */}
          <div className="absolute inset-0">
            <img
              src="/images/cta-backdrop.jpg"
              alt="Modern automated architectural entrance at dusk"
              className="h-full w-full object-cover object-center opacity-40 lg:ml-auto lg:w-[55%] lg:opacity-55"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#081426] via-[#10213B]/95 to-[#10213B]/70"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              {/* Left: Bold Headline */}
              <div className="max-w-md lg:pr-8">
                <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
                  {title}
                  <br />
                  Your Space{' '}
                  <span className="text-[#F0CC75]">{highlight}</span>
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">
                  {description}
                </p>
              </div>

              {/* Center: Phone Numbers with vertical separator on desktop */}
              <div className="flex flex-col gap-4 border-l-0 border-white/15 pl-0 sm:flex-row sm:items-center sm:gap-7 lg:border-l lg:pl-10">
                <a
                  href={COMPANY.phonePrimaryHref}
                  className="group inline-flex items-center gap-3 text-white transition-colors hover:text-[#F0CC75]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors group-hover:border-[#D6A83C] group-hover:bg-[#D6A83C]/15">
                    <Phone className="h-4 w-4 text-[#F0CC75]" />
                  </span>
                  <span className="tabular-nums text-[17px] font-bold tracking-[0.02em] whitespace-nowrap">
                    {COMPANY.phonePrimary}
                  </span>
                </a>

                <a
                  href={COMPANY.phoneSecondaryHref}
                  className="group inline-flex items-center gap-3 text-white transition-colors hover:text-[#F0CC75]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors group-hover:border-[#D6A83C] group-hover:bg-[#D6A83C]/15">
                    <Phone className="h-4 w-4 text-[#F0CC75]" />
                  </span>
                  <span className="tabular-nums text-[17px] font-bold tracking-[0.02em] whitespace-nowrap">
                    {COMPANY.phoneSecondary}
                  </span>
                </a>
              </div>

              {/* Right: White Pill WhatsApp Button */}
              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-7 py-4 text-[14.5px] font-bold text-[#10213B] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0CC75] hover:text-[#081426]"
              >
                <MessageCircle className="h-5 w-5 text-[#10213B]" strokeWidth={2} />
                <span>WhatsApp Enquiry</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
