import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GYM_CONFIG } from '../config/gymConfig';
import { scrollToSection } from '../utils/scrollController';

interface NavbarProps {
  onOpenJoinModal: (defaultIntent?: string) => void;
}

const NAV_LINKS = [
  { label: 'Facilities', href: '#facilities' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#08080A]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#08080A]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-xl font-bold uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-90"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#DC2626]"
          >
            <rect x="2" y="7" width="3" height="10" fill="currentColor" />
            <rect x="6" y="4" width="3" height="16" fill="#F4F4F6" />
            <rect x="9" y="10.5" width="6" height="3" fill="#F4F4F6" />
            <rect x="15" y="4" width="3" height="16" fill="#F4F4F6" />
            <rect x="19" y="7" width="3" height="10" fill="currentColor" />
          </svg>
          <span>{GYM_CONFIG.brand.name}</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              <span>{link.label}</span>
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#DC2626] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenJoinModal('7-Day Trial Pass')}
            className="hidden whitespace-nowrap shrink-0 rounded-sm bg-[#DC2626] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#B91C1C] sm:inline-flex"
          >
            Join Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#111115] text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#0B0B0E] px-6 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-3.5 text-base font-medium text-zinc-200 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenJoinModal('7-Day Trial Pass');
            }}
            className="mt-4 w-full rounded-sm bg-[#DC2626] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B91C1C]"
          >
            Join Now
          </button>
        </div>
      )}
    </header>
  );
};
