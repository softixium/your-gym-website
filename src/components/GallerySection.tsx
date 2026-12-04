import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GYM_CONFIG, GalleryItem } from '../config/gymConfig';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

type FilterCategory = 'All' | 'Strength Floor' | 'Conditioning' | 'Recovery';
const CATEGORIES: FilterCategory[] = ['All', 'Strength Floor', 'Conditioning', 'Recovery'];

export const GallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All'
      ? GYM_CONFIG.gallery
      : GYM_CONFIG.gallery.filter((item) => item.category === filter);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
  }, [filter]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0)
          setLightboxItem(visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    const nextIdx = (idx + dir + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative border-t border-white/10 bg-[#08080A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Inside {GYM_CONFIG.brand.name}
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-6xl"
            >
              Facility Gallery
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by training zone"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-white/15 bg-[#111115] p-1"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap shrink-0 rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  filter === cat
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {visibleItems.map((item, idx) => {
            const spanClass =
              item.aspect === 'wide'
                ? 'md:col-span-7 h-[320px] md:h-[380px]'
                : item.aspect === 'tall'
                  ? 'md:col-span-5 h-[320px] md:h-[380px]'
                  : idx % 2 === 0
                    ? 'md:col-span-5 h-[320px] md:h-[380px]'
                    : 'md:col-span-7 h-[320px] md:h-[380px]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`gallery-card group relative overflow-hidden rounded-sm border border-white/10 bg-[#111115] text-left focus-visible:ring-2 focus-visible:ring-[#DC2626] ${spanClass}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-[#08080A]/25 to-transparent" />
                <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#08080A]/80 text-zinc-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#DC2626]">
                    {item.category}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 md:p-10"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-sm border border-white/15 bg-[#0B0B0E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#DC2626]">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-zinc-300 hover:border-[#DC2626] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[55vh] w-full bg-black md:h-[68vh]">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => navigateLightbox(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#08080A]/85 text-white hover:border-[#DC2626]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => navigateLightbox(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#08080A]/85 text-white hover:border-[#DC2626]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-5 py-3 text-sm text-zinc-300">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
