import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GYM_CONFIG } from '../config/gymConfig';

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseAndTestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-item', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.testimonial-item', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="relative border-t border-white/10 bg-[#08080A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Why Choose Us Header & Pillars */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Why Choose {GYM_CONFIG.brand.shortMark}
            </p>
            <h2
              id="why-us-heading"
              className="mt-2 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white md:text-5xl text-balance"
            >
              Built for output, not gym-floor theater.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Every operational decision—from membership caps to barbell maintenance—protects the
              quality of your training hour.
            </p>
          </div>

          <div className="pillars-grid grid grid-cols-1 divide-y divide-white/10 border border-white/10 bg-[#111115] sm:grid-cols-2 sm:divide-x lg:col-span-8">
            {GYM_CONFIG.whyChooseUs.map((pillar) => (
              <div key={pillar.index} className="pillar-item flex flex-col justify-between p-7 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs text-[#DC2626]">
                      {pillar.index}.
                    </span>
                    <span className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-zinc-400">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Adjacent Member Outcomes / Testimonials */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
                Member Results
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
                Verified Floor Outcomes
              </h3>
            </div>
            <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-zinc-400">
              Measured across 12-to-30 month training blocks
            </p>
          </div>

          <div className="testimonials-grid mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {GYM_CONFIG.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="testimonial-item flex flex-col justify-between rounded-sm border border-white/10 bg-[#111115] p-7 lg:p-8"
              >
                <div>
                  <div className="font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-[#DC2626]">
                    {item.outcomeMetric}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-200 md:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span>{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.tenure}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
