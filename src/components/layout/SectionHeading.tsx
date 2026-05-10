import { type ReactNode } from 'react';

type Props = {
  /** Foreground heading text — short, sentence-style. */
  children: ReactNode;
  /** Backdrop label, rendered behind the heading at large scale. */
  backdrop: string;
  /** Small kicker label above the heading (e.g. "01 / Design Work"). */
  kicker?: string;
  /** Optional dark theme for sections on dark backgrounds. */
  tone?: 'light' | 'dark';
};

export default function SectionHeading({
  children,
  backdrop,
  kicker,
  tone = 'light',
}: Props) {
  const isDark = tone === 'dark';

  return (
    <div className="relative mb-12 lg:mb-20">
      {/* Backdrop label — oversized, low opacity */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -top-6 lg:-top-12 select-none whitespace-nowrap text-center font-display font-black text-mega-2 leading-none tracking-tight ${
          isDark ? 'text-paper/[0.06]' : 'text-ink/[0.05]'
        }`}
      >
        {backdrop}
      </span>

      <div className="relative z-10">
        {kicker && (
          <p
            className={`text-[11px] tracking-[0.4em] uppercase font-semibold mb-4 ${
              isDark ? 'text-ochre' : 'text-red'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          className={`font-display font-bold text-mega-3 leading-[0.95] tracking-tight ${
            isDark ? 'text-paper' : 'text-ink'
          }`}
        >
          {children}
        </h2>
      </div>
    </div>
  );
}
