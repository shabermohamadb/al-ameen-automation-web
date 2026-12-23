import { FormEvent, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { COMPANY, SOLUTIONS, getWhatsAppUrl } from '../data/siteData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SOLUTIONS[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const formattedWhatsAppEnquiry = `Hello Al Ameen Automation,\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nService: ${service}\nMessage: ${message}`;

  return (
    <div className="bg-[#F7F8FA]">
      <PageHero
        title="Contact Us"
        subtitle="Let's Get in Touch"
        breadcrumbLabel="Contact"
        image="/images/cta-backdrop.jpg"
        imageAlt="Modern commercial building with automated rolling shutter and gate"
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {/* 3-column layout matching reference board */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Column 1: Contact Details */}
            <Reveal className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#10213B]/8 bg-white p-7 shadow-card sm:p-8">
                <div>
                  <span className="inline-block h-[3px] w-10 rounded-full bg-[#D6A83C]" aria-hidden="true" />
                  <h2 className="mt-4 text-[26px] font-extrabold text-[#081426]">
                    Get in Touch
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.68] text-[#657184]">
                    We are always here to help. Reach out to us for site visits,
                    product enquiries, quotes, or technical support.
                  </p>

                  <div className="mt-7 space-y-5">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10213B] text-[#F0CC75]">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#657184]">
                          Phone
                        </div>
                        <a
                          href={COMPANY.phonePrimaryHref}
                          className="mt-0.5 block text-[15.5px] font-bold text-[#10213B] hover:text-[#D6A83C]"
                        >
                          {COMPANY.phonePrimary}
                        </a>
                        <a
                          href={COMPANY.phoneSecondaryHref}
                          className="block text-[15px] font-semibold text-[#4B586B] hover:text-[#D6A83C]"
                        >
                          {COMPANY.phoneSecondary}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10213B] text-[#F0CC75]">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#657184]">
                          Email
                        </div>
                        <a
                          href={`mailto:${COMPANY.email}`}
                          className="mt-0.5 block break-all text-[14.5px] font-semibold text-[#10213B] hover:text-[#D6A83C]"
                        >
                          {COMPANY.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10213B] text-[#F0CC75]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#657184]">
                          Address
                        </div>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[#10213B]">
                          {COMPANY.addressLine1}
                          <br />
                          {COMPANY.addressLine2}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10213B] text-[#F0CC75]">
                        <Clock className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#657184]">
                          Working Hours
                        </div>
                        <p className="mt-0.5 text-[14px] font-medium text-[#10213B]">
                          {COMPANY.hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D6A83C] px-5 py-3.5 text-[14px] font-bold text-[#081426] transition-all hover:bg-[#F0CC75]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            {/* Column 2: Send Us a Message Form */}
            <Reveal className="lg:col-span-5" delay={0.08}>
              <div className="h-full rounded-[24px] border border-[#10213B]/8 bg-white p-7 shadow-card sm:p-8">
                <h2 className="text-[24px] font-extrabold text-[#081426]">
                  Send us a Message
                </h2>
                <p className="mt-1.5 text-[14px] text-[#657184]">
                  Fill out the form and our automation team will respond promptly.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-[#D6A83C]/40 bg-[#F7F8FA] p-6 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10213B] text-[#F0CC75]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold text-[#081426]">
                      Thank You, {name}!
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#657184]">
                      Your enquiry for <strong>{service}</strong> is ready. For
                      the fastest response, send it directly to our WhatsApp desk
                      or expect a callback on <strong>{phone}</strong>.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                      <a
                        href={getWhatsAppUrl(formattedWhatsAppEnquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10213B] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#18385E]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#F0CC75]" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="rounded-full border border-[#10213B]/20 px-5 py-3 text-[13.5px] font-semibold text-[#10213B] hover:border-[#D6A83C]"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[13px] font-semibold text-[#10213B]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#10213B]/15 bg-[#F7F8FA] px-4 py-3 text-[14px] text-[#101C2E] outline-none transition-colors focus:border-[#D6A83C] focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-[13px] font-semibold text-[#10213B]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 96294 95874"
                          className="w-full rounded-xl border border-[#10213B]/15 bg-[#F7F8FA] px-4 py-3 text-[14px] text-[#101C2E] outline-none transition-colors focus:border-[#D6A83C] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-[13px] font-semibold text-[#10213B]"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#10213B]/15 bg-[#F7F8FA] px-4 py-3 text-[14px] text-[#101C2E] outline-none transition-colors focus:border-[#D6A83C] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-[13px] font-semibold text-[#10213B]"
                      >
                        Solution Required
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-[#10213B]/15 bg-[#F7F8FA] px-4 py-3 text-[14px] text-[#101C2E] outline-none transition-colors focus:border-[#D6A83C] focus:bg-white"
                      >
                        {SOLUTIONS.map((sol) => (
                          <option key={sol.slug} value={sol.title}>
                            {sol.title}
                          </option>
                        ))}
                        <option value="Custom Automation Enquiry">
                          Custom Automation Enquiry
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-[13px] font-semibold text-[#10213B]"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your gate, shutter, or access control requirement..."
                        className="w-full resize-none rounded-xl border border-[#10213B]/15 bg-[#F7F8FA] px-4 py-3 text-[14px] text-[#101C2E] outline-none transition-colors focus:border-[#D6A83C] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#10213B] px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-md transition-all hover:bg-[#18385E]"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4 text-[#F0CC75]" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Column 3: Interactive Location Map */}
            <Reveal className="lg:col-span-3" delay={0.14}>
              <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-[24px] border border-[#10213B]/8 bg-white p-3 shadow-card">
                <div className="relative flex-1 overflow-hidden rounded-[16px] bg-[#E8ECF2]">
                  <iframe
                    title="Al Ameen Automation Location Map"
                    src={COMPANY.mapEmbedUrl}
                    className="h-full min-h-[320px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pb-1 pt-3">
                  <div>
                    <div className="text-[13.5px] font-bold text-[#081426]">
                      Al Ameen Automation
                    </div>
                    <div className="text-[12px] text-[#657184]">
                      Kadayampatti, Salem Dt.
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Kadayampatti,Salem,Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#10213B]/6 px-3 py-1.5 text-[11.5px] font-bold text-[#10213B] transition-colors hover:bg-[#D6A83C] hover:text-[#081426]"
                  >
                    Directions →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
