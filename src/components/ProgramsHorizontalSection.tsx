import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, Flame } from 'lucide-react';
import { GYM_CONFIG, TrainingProgram } from '../config/gymConfig';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ProgramsHorizontalSectionProps {
  onSelectProgram: (program: TrainingProgram) => void;
}

export const ProgramsHorizontalSection: React.FC<ProgramsHorizontalSectionProps> = ({
  onSelectProgram,
}) => {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 48);

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 64px',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="programs"
      ref={wrapperRef}
      aria-labelledby="programs-heading"
      className="relative overflow-hidden bg-[#08080A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Periodized Coaching Tracks
            </p>
            <h2
              id="programs-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl"
            >
              Training Programs
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono-tabular text-xs uppercase tracking-[0.16em] text-zinc-400 md:inline">
              Scroll to traverse tracks
            </span>
            <div className="hidden h-1 w-28 overflow-hidden bg-white/10 md:block">
              <div
                className="h-full bg-[#DC2626] transition-[width] duration-75"
                style={{ width: `${Math.max(12, Math.round(scrollProgress * 100))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="mt-10 overflow-x-auto px-6 pb-4 md:overflow-visible md:px-12 md:pb-0">
        <div
          ref={trackRef}
          className="flex w-max gap-6 snap-x snap-mandatory md:snap-none will-change-transform"
        >
          {GYM_CONFIG.programs.map((program) => (
            <article
              key={program.id}
              className="group flex w-[84vw] max-w-[430px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#111115] transition-colors duration-200 hover:border-white/25 md:w-[440px]"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden">
                  <ResilientImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/20 to-transparent" />
                  <div className="absolute left-5 top-4 font-mono-tabular text-xs uppercase tracking-[0.2em] text-white/90">
                    {program.index} · {program.focus}
                  </div>
                </div>

                <div className="p-6 lg:p-7">
                  <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                    {program.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                      <Clock className="h-3.5 w-3.5 text-[#DC2626]" />
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                      <Flame className="h-3.5 w-3.5 text-[#DC2626]" />
                      {program.intensity}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {program.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-300">
                    {program.outcomes.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1 w-1 shrink-0 bg-[#DC2626]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#0D0D11] px-6 py-4">
                <span className="truncate pr-3 font-mono-tabular text-[11px] text-zinc-400">
                  {program.scheduleSummary}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProgram(program)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:text-[#DC2626]"
                >
                  <span>Program Details</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
