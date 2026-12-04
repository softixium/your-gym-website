import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { GYM_CONFIG } from '../config/gymConfig';
import { scrollToSection } from '../utils/scrollController';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.08, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#08080A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Architectural Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="about-reveal flex items-center gap-3 font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
                <span>{GYM_CONFIG.about.eyebrow}</span>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-400">{GYM_CONFIG.brand.established}</span>
              </div>

              <h2
                id="about-heading"
                className="about-reveal mt-4 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white md:text-5xl text-balance"
              >
                {GYM_CONFIG.about.heading}
              </h2>

              <p className="about-reveal mt-6 text-lg font-medium leading-relaxed text-zinc-200">
                {GYM_CONFIG.about.lead}
              </p>

              <p className="about-reveal mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
                {GYM_CONFIG.about.body}
              </p>
            </div>

            <div className="about-reveal mt-10">
              <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border border-white/10 bg-[#111115]">
                {GYM_CONFIG.about.pillars.map((pillar) => (
                  <div key={pillar.label} className="p-5">
                    <div className="font-mono-tabular text-2xl font-semibold text-white">
                      {pillar.value}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.12em] text-zinc-400">
                      {pillar.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => scrollToSection('#facilities')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#DC2626]"
                >
                  <span>Inspect Training Zones</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DC2626]" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Parallax Image Column */}
          <div className="lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden rounded-sm border border-white/10 bg-[#111115] lg:h-full lg:min-h-[540px]">
              <div ref={imageWrapRef} className="h-full w-full will-change-transform">
                <ResilientImage
                  src={GYM_CONFIG.about.image}
                  alt={GYM_CONFIG.about.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-zinc-300">
                <span className="font-medium uppercase tracking-[0.14em]">
                  {GYM_CONFIG.brand.name} Floor
                </span>
                <span className="font-mono-tabular text-zinc-400">
                  {GYM_CONFIG.contact.coordinatesLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
