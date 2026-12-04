import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { GYM_CONFIG } from '../config/gymConfig';
import { scrollToSection } from '../utils/scrollController';
import { ResilientImage } from './ResilientImage';
import { HeroIronCanvas } from './three/HeroIronCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenJoinModal: (defaultIntent?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenJoinModal }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const [activeSlide, setActiveSlide] = useState(0);

  // Subtle architectural backdrop transition every 6s
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % GYM_CONFIG.hero.slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const slides = GYM_CONFIG.hero.slides;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#08080A] pt-24 pb-8 lg:pt-28"
    >
      {/* Background Architectural Media Transitions with Measured Scrim */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.image + idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              idx === activeSlide ? 'opacity-50' : 'opacity-0'
            }`}
          >
            <ResilientImage
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/82 to-[#08080A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/65" />
      </div>

      {/* Main Two-Column Hero Content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-7">
          <div className="hero-stagger flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
            <span>{GYM_CONFIG.brand.cityLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#DC2626]">{GYM_CONFIG.hero.eyebrow}</span>
          </div>

          <h1 className="hero-stagger mt-5 font-display text-[clamp(3.25rem,7.2vw,6.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-white text-balance">
            {GYM_CONFIG.hero.headlineLines.map((line, i) => (
              <span
                key={line}
                className={`block ${i === 1 ? 'text-[#DC2626]' : 'text-white'}`}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {GYM_CONFIG.hero.subheadline}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenJoinModal('7-Day Trial Pass')}
              className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-sm bg-[#DC2626] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:bg-[#B91C1C]"
            >
              <span>{GYM_CONFIG.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#facilities')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-white/20 bg-[#111115]/80 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-200 transition-colors hover:border-white/50 hover:text-white"
            >
              <span>{GYM_CONFIG.hero.secondaryCta}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Slide Selector Strip */}
          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">
            {slides.map((slide, idx) => (
              <button
                key={slide.caption}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`group flex items-center gap-2 text-left text-xs transition-colors ${
                  idx === activeSlide ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span
                  className={`font-mono-tabular ${
                    idx === activeSlide ? 'text-[#DC2626]' : 'text-zinc-600'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="whitespace-nowrap">{slide.caption}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 3D Centerpiece */}
        <div className="hero-stagger relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[540px]">
          <HeroIronCanvas scrollProgressRef={scrollProgressRef} />
        </div>
      </div>

      {/* Full-Width 4-Column Architectural Metrics Row */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-2 divide-y divide-white/10 border border-white/10 bg-[#0D0D11]/90 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {GYM_CONFIG.hero.keyMetrics.map((metric) => (
            <div key={metric.label} className="px-5 py-4 lg:px-7 lg:py-5">
              <div className="font-mono-tabular text-xl font-semibold tracking-tight text-white md:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
