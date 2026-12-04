import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { GYM_CONFIG } from '../config/gymConfig';
import { scrollToSection } from '../utils/scrollController';

interface ContactAndFooterSectionProps {
  onOpenJoinModal: (defaultIntent?: string) => void;
}

export const ContactAndFooterSection: React.FC<ContactAndFooterSectionProps> = ({
  onOpenJoinModal,
}) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('7-Day Trial Pass');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyAddress = async () => {
    const full = `${GYM_CONFIG.contact.addressLine1}, ${GYM_CONFIG.contact.addressLine2}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number or leave it blank.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <>
      {/* Location & Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative border-t border-white/10 bg-[#0B0B0E] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Location & Operating Hours Column */}
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
                Location & Hours
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
              >
                Visit the Club
              </h2>

              <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <div>
                    <div className="font-medium text-white">
                      {GYM_CONFIG.contact.addressLine1}
                    </div>
                    <div className="text-sm text-zinc-400">{GYM_CONFIG.contact.addressLine2}</div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#111115] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                            <span>Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>

                      <a
                        href={GYM_CONFIG.contact.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#111115] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                      >
                        <span>Open Directions</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#DC2626]" />
                  <a
                    href={`tel:${GYM_CONFIG.contact.phone}`}
                    className="font-mono-tabular text-sm text-zinc-200 hover:text-white"
                  >
                    {GYM_CONFIG.contact.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#DC2626]" />
                  <a
                    href={`mailto:${GYM_CONFIG.contact.email}`}
                    className="text-sm text-zinc-200 hover:text-white"
                  >
                    {GYM_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              {/* Operating Hours Table */}
              <div className="mt-8 rounded-sm border border-white/10 bg-[#111115] p-6">
                <div className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Club Access Schedule
                </div>
                <dl className="mt-4 divide-y divide-white/10 text-sm">
                  {GYM_CONFIG.contact.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between py-2.5">
                      <dt className="text-zinc-300">{row.days}</dt>
                      <dd className="font-mono-tabular font-medium text-white">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Private Tour / Consultation Form */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-white/10 bg-[#111115] p-7 md:p-10">
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                  Schedule a Private Tour
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Meet a strength coach on the floor, review your training goals, and activate a
                  complimentary trial session.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-sm border border-white/15 bg-[#0B0B0E] p-8">
                    <div className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#DC2626]">
                      Request Confirmed
                    </div>
                    <h4 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                      We have reserved your inquiry, {name}.
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      Our membership concierge will reach out to{' '}
                      <span className="font-medium text-white">{email}</span> within one business
                      day to lock in your tour window for{' '}
                      <span className="font-medium text-white">{interest}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-6 rounded-sm border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#DC2626]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-300"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="mt-2 w-full rounded-sm border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="mt-2 w-full rounded-sm border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-300"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="mt-2 w-full rounded-sm border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-interest"
                          className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-300"
                        >
                          Primary Interest
                        </label>
                        <select
                          id="contact-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="mt-2 w-full rounded-sm border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white transition-colors focus:border-[#DC2626] focus:outline-none"
                        >
                          <option value="7-Day Trial Pass">7-Day Trial Pass</option>
                          <option value="Foundation Membership">Foundation Membership</option>
                          <option value="Performance Membership">Performance Membership</option>
                          <option value="Black Card Coaching">Black Card Coaching</option>
                          <option value="1-on-1 Assessment">1-on-1 Coach Assessment</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-300"
                      >
                        Training Goals or Preferred Visit Window
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred tour days, training background, or questions..."
                        className="mt-2 w-full rounded-sm border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#DC2626] focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-[#EF4444]">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#DC2626] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B91C1C] sm:w-auto"
                    >
                      <span>Request Club Tour</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Strong Join Now CTA Band */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#08080A] py-24 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 0%, rgba(220,38,38,0.22), transparent 65%)',
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-6 text-center lg:px-12">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#DC2626]">
            {GYM_CONFIG.finalCta.eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-bold uppercase leading-[0.96] tracking-tight text-white md:text-7xl text-balance">
            {GYM_CONFIG.finalCta.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
            {GYM_CONFIG.finalCta.subtext}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenJoinModal('7-Day Trial Pass')}
              className="group inline-flex items-center gap-2.5 rounded-sm bg-[#DC2626] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B91C1C]"
            >
              <span>{GYM_CONFIG.finalCta.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#membership')}
              className="rounded-sm border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-white/50 hover:text-white"
            >
              Compare Plans
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Architectural Footer */}
      <footer className="border-t border-white/10 bg-[#070709] py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center lg:px-12">
          <div>
            <div className="font-display text-xl font-bold uppercase tracking-[0.1em] text-white">
              {GYM_CONFIG.brand.name}
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              {GYM_CONFIG.brand.tagline} · {GYM_CONFIG.contact.addressLine1}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a
              href="#facilities"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#facilities');
              }}
              className="hover:text-white"
            >
              Facilities
            </a>
            <a
              href="#programs"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#programs');
              }}
              className="hover:text-white"
            >
              Programs
            </a>
            <a
              href="#trainers"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#trainers');
              }}
              className="hover:text-white"
            >
              Trainers
            </a>
            <a
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#membership');
              }}
              className="hover:text-white"
            >
              Membership
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="hover:text-white"
            >
              Contact
            </a>
          </nav>

          <div className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} {GYM_CONFIG.brand.legalName}
          </div>
        </div>
      </footer>
    </>
  );
};
