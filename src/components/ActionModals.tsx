import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Flame, X } from 'lucide-react';
import { GYM_CONFIG, TrainingProgram } from '../config/gymConfig';
import { ResilientImage } from './ResilientImage';

interface JoinModalProps {
  isOpen: boolean;
  initialIntent: string;
  onClose: () => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, initialIntent, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedOption, setSelectedOption] = useState(initialIntent);
  const [preferredTime, setPreferredTime] = useState('Morning (06:00 – 10:00)');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setSelectedOption(initialIntent);
    setConfirmed(false);
    setError('');
  }, [initialIntent, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please provide a valid phone number so we can text your pass.');
      return;
    }
    setConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-sm border border-white/15 bg-[#111115] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <div className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#DC2626]">
              {GYM_CONFIG.brand.name}
            </div>
            <h2
              id="join-modal-title"
              className="font-display text-2xl font-bold uppercase tracking-tight text-white"
            >
              Membership & Trial Activation
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-zinc-400 hover:border-[#DC2626] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {confirmed ? (
            <div className="py-4 text-left">
              <CheckCircle2 className="h-9 w-9 text-[#DC2626]" />
              <h3 className="mt-4 font-display text-3xl font-bold uppercase text-white">
                Pass Reserved for {fullName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Your confirmation for <span className="font-semibold text-white">{selectedOption}</span>{' '}
                ({preferredTime}) has been sent to{' '}
                <span className="font-semibold text-white">{email}</span>. Present your confirmation
                at {GYM_CONFIG.contact.addressLine1} to collect your floor keycard.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full rounded-sm bg-[#DC2626] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#B91C1C]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="modal-intent"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                >
                  Selected Track or Plan
                </label>
                <input
                  id="modal-intent"
                  type="text"
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Hayes"
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 392-1180"
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                >
                  Email Address
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@domain.com"
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-window"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"
                >
                  Preferred Training Window
                </label>
                <select
                  id="modal-window"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#DC2626] focus:outline-none"
                >
                  <option value="Morning (06:00 – 10:00)">Morning (06:00 – 10:00)</option>
                  <option value="Midday (11:00 – 15:00)">Midday (11:00 – 15:00)</option>
                  <option value="Evening (17:00 – 21:00)">Evening (17:00 – 21:00)</option>
                  <option value="Weekend Open Floor">Weekend Open Floor</option>
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#EF4444]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#DC2626] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B91C1C]"
              >
                <span>Confirm Reservation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProgramModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onBookProgram: (programName: string) => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({
  program,
  onClose,
  onBookProgram,
}) => {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-sm border border-white/15 bg-[#111115]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full">
          <ResilientImage
            src={program.image}
            alt={program.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/35 to-transparent" />
          <button
            type="button"
            aria-label="Close program details"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-[#08080A]/80 text-white hover:border-[#DC2626]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6">
            <div className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#DC2626]">
              {program.index} · {program.focus}
            </div>
            <h2
              id="program-modal-title"
              className="mt-1 font-display text-3xl font-bold uppercase text-white"
            >
              {program.name}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-5 border-b border-white/10 pb-4 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <Clock className="h-3.5 w-3.5 text-[#DC2626]" />
              {program.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <Flame className="h-3.5 w-3.5 text-[#DC2626]" />
              {program.intensity}
            </span>
            <span className="font-mono-tabular text-zinc-400">{program.scheduleSummary}</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-200 md:text-base">
            {program.description}
          </p>

          <div className="mt-6">
            <div className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-zinc-400">
              Key Training Outcomes
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {program.outcomes.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#DC2626]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-300 hover:text-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookProgram(`Program Trial: ${program.name}`)}
              className="inline-flex items-center gap-2 rounded-sm bg-[#DC2626] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#B91C1C]"
            >
              <span>Book Trial Session</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
