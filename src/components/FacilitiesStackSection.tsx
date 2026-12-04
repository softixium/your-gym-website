import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { GYM_CONFIG } from '../config/gymConfig';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface FacilitiesStackSectionProps {
  onOpenJoinModal: (defaultIntent?: string) => void;
}

export const FacilitiesStackSection: React.FC<FacilitiesStackSectionProps> = ({
  onOpenJoinModal,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const dims = dimRefs.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length < 2) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      // Position cards 1..N below the viewport frame initially
      cards.forEach((card, i) => {
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 112,
          scale: 1,
          transformOrigin: 'center top',
          zIndex: i + 1,
        });
      });

      dims.forEach((dim) => gsap.set(dim, { opacity: 0 }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 76px',
          end: () => `+=${(cards.length - 1) * window.innerHeight * 0.92}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;

        // Incoming card glides smoothly up over the pinned previous stack
        tl.to(
          card,
          {
            yPercent: i * 2.2, // slight vertical step so top rim of previous cards stays visible
            duration: 1,
            ease: 'power2.inOut',
          },
          i - 1,
        );

        // Previous card recedes in scale & dims realistically underneath
        const prevCard = cards[i - 1];
        const prevDim = dims[i - 1];
        if (prevCard) {
          tl.to(
            prevCard,
            {
              scale: 0.93,
              y: -14,
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1,
          );
        }
        if (prevDim) {
          tl.to(
            prevDim,
            {
              opacity: 0.55,
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1,
          );
        }

        // Earlier cards compress slightly deeper for multi-layer depth
        for (let j = 0; j < i - 1; j++) {
          tl.to(
            cards[j],
            {
              scale: Math.max(0.84, 0.93 - (i - 1 - j) * 0.04),
              y: -14 - (i - 1 - j) * 10,
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1,
          );
        }
      });

      return () => {
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const facilities = GYM_CONFIG.facilities;

  return (
    <section
      id="facilities"
      ref={sectionRef}
      aria-labelledby="facilities-heading"
      className="relative bg-[#08080A] pt-16 pb-20 md:pb-28"
    >
      {/* Section Header */}
      <div className="mx-auto mb-10 max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Specialized Architecture
            </p>
            <h2
              id="facilities-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl"
            >
              Training Facilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Four purpose-built training zones engineered with competition flooring, acoustic
            separation, and dedicated recovery infrastructure.
          </p>
        </div>
      </div>

      {/* Pinned Stacking Cards Stage (Desktop) & Clean Stack (Mobile) */}
      <div
        ref={stageRef}
        className="mx-auto max-w-[1440px] px-6 lg:px-12"
      >
        <div className="relative flex flex-col gap-6 md:block md:h-[min(78vh,640px)]">
          {facilities.map((facility, index) => (
            <div
              key={facility.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="relative overflow-hidden rounded-sm border border-white/12 bg-[#111115] shadow-[0_24px_64px_rgba(0,0,0,0.65)] md:absolute md:inset-x-0 md:top-0 md:h-[min(74vh,600px)]"
            >
              {/* Darkening scrim controlled by ScrollTrigger as next card covers it */}
              <div
                ref={(el) => {
                  dimRefs.current[index] = el;
                }}
                className="pointer-events-none absolute inset-0 z-30 bg-[#050507] opacity-0"
              />

              <div className="grid h-full grid-cols-1 items-stretch md:grid-cols-12">
                {/* Left Content Column */}
                <div className="flex flex-col justify-between p-7 md:col-span-5 md:p-10 lg:p-12">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
                        {facility.index} / Zone
                      </span>
                      <span className="font-mono-tabular text-xs text-zinc-400">
                        {facility.areaMetric}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-white lg:text-4xl text-balance">
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">
                      {facility.subtitle}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-zinc-300 md:text-base">
                      {facility.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-4 text-xs text-zinc-300">
                      {facility.specs.map((spec, sIdx) => (
                        <React.Fragment key={spec}>
                          <span>{spec}</span>
                          {sIdx < facility.specs.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenJoinModal(`Tour: ${facility.title}`)}
                      className="group mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-white/20 bg-[#18181E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                    >
                      <span>Book Zone Tour</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Right Media Column */}
                <div className="relative h-60 w-full overflow-hidden md:col-span-7 md:h-full">
                  <ResilientImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111115] via-transparent to-transparent md:w-28" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
