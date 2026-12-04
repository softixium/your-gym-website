import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { GYM_CONFIG, MembershipTier } from '../config/gymConfig';

interface MembershipSectionProps {
  onSelectTier: (tier: MembershipTier, billing: 'monthly' | 'annual') => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectTier }) => {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="relative border-t border-white/10 bg-[#0B0B0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Capped to 450 Active Members
            </p>
            <h2
              id="membership-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl"
            >
              Membership Plans
            </h2>
          </div>

          {/* Interactive Billing Segmented Control */}
          <div
            role="group"
            aria-label="Billing interval"
            className="inline-flex w-fit items-center gap-1 rounded-sm border border-white/15 bg-[#111115] p-1"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                billing === 'monthly'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                billing === 'annual'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Annual · Save 15%
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {GYM_CONFIG.memberships.map((tier) => {
            const activePrice =
              billing === 'monthly' ? tier.monthlyPrice : tier.annualMonthlyPrice;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-sm border p-7 lg:p-9 transition-colors duration-200 ${
                  tier.featured
                    ? 'border-[#DC2626]/70 bg-[#141114]'
                    : 'border-white/10 bg-[#111115] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#DC2626]">
                        Most Selected
                      </span>
                    )}
                  </div>

                  <p className="mt-2 min-h-[42px] text-sm leading-relaxed text-zinc-400">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-white/10 py-6">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-tabular text-5xl font-semibold tracking-tight text-white">
                        ${activePrice}
                      </span>
                      <span className="text-xs uppercase tracking-[0.14em] text-zinc-400">
                        / month
                      </span>
                    </div>
                    <div className="mt-2 font-mono-tabular text-xs text-zinc-400">
                      {tier.accessWindow}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm text-zinc-300">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(tier, billing)}
                  className={`group mt-8 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    tier.featured
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'border border-white/20 bg-[#18181E] text-white hover:border-[#DC2626] hover:bg-[#DC2626]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
