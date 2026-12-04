import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { GYM_CONFIG, PersonalTrainer } from '../config/gymConfig';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface TrainersSectionProps {
  onBookTrainer: (trainer: PersonalTrainer) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onBookTrainer }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.trainer-card', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trainers"
      ref={sectionRef}
      aria-labelledby="trainers-heading"
      className="relative border-t border-white/10 bg-[#0B0B0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Coaching Staff
            </p>
            <h2
              id="trainers-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl"
            >
              Personal Trainers
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Accredited strength specialists, Olympic lifting coaches, and clinical movement
            practitioners dedicated to measurable progression.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {GYM_CONFIG.trainers.map((trainer) => (
            <article
              key={trainer.id}
              className="trainer-card group grid grid-cols-1 overflow-hidden rounded-sm border border-white/10 bg-[#111115] transition-colors duration-200 hover:border-white/25 sm:grid-cols-12"
            >
              <div className="relative h-72 overflow-hidden sm:col-span-5 sm:h-auto sm:min-h-[340px]">
                <ResilientImage
                  src={trainer.image ?? ''}
                  alt={trainer.imageAlt}
                  fallbackLabel={trainer.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#111115]/40" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7 lg:p-8">
                <div>
                  <div className="font-mono-tabular text-xs text-zinc-400">
                    {trainer.credentials}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#DC2626]">
                    {trainer.role}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{trainer.bio}</p>

                  <div className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-400">
                    <span className="font-medium text-zinc-200">Focus: </span>
                    {trainer.specialty}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <span className="truncate text-xs text-zinc-400">{trainer.accentNote}</span>
                  <button
                    type="button"
                    onClick={() => onBookTrainer(trainer)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-sm border border-white/20 bg-[#18181E] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                  >
                    <span>Book Assessment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
