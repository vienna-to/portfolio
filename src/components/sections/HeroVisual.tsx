type Props = {
  /**
   * Optional photo path. When provided, renders the photo instead of the
   * designed placeholder block. The placeholder is composed so that swapping
   * to a real photo (face-prominent or figure-only) does not require a layout
   * redesign — the photo simply fills the same aspect-ratio container.
   */
  photoSrc?: string;
  photoAlt?: string;
};

export default function HeroVisual({ photoSrc, photoAlt }: Props) {
  return (
    <div className="relative aspect-[4/5] w-full max-w-[560px] mx-auto">
      {/* Layered background blocks — visible only behind the placeholder.
          When a real photo is provided, these still peek as editorial accents. */}
      <div
        aria-hidden="true"
        className="absolute -top-3 -left-4 w-full h-full bg-red/90 rotate-[-4deg] rounded-sm"
      />
      <div
        aria-hidden="true"
        className="absolute top-2 right-3 w-32 h-32 bg-ochre rotate-[8deg] rounded-sm hidden md:block"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-6 -left-6 w-20 h-20 bg-ink-blue rotate-[-15deg] rounded-sm hidden md:block"
      />

      {/* Main visual frame */}
      <div className="relative w-full h-full bg-cream border-2 border-ink overflow-hidden">
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={photoAlt ?? ''}
            className="w-full h-full object-cover"
          />
        ) : (
          <PlaceholderComposition />
        )}
      </div>
    </div>
  );
}

/**
 * Designed placeholder — color-blocked composition that reads as intentional.
 * Replace with a real photo by passing photoSrc to HeroVisual.
 */
function PlaceholderComposition() {
  return (
    <div className="relative w-full h-full" aria-hidden="true">
      {/* Diagonal red wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-red/20 via-cream to-ochre/30" />

      {/* Off-center red block (suggests a figure) */}
      <div className="absolute left-[18%] top-[14%] w-[55%] h-[70%] bg-red opacity-90" />

      {/* Ochre rectangle behind */}
      <div className="absolute right-[10%] top-[28%] w-[28%] h-[42%] bg-ochre" />

      {/* Ink-blue accent line */}
      <div className="absolute left-[12%] bottom-[18%] w-[42%] h-1 bg-ink-blue" />

      {/* VT monogram embedded */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="font-display text-[clamp(4rem,12vw,9rem)] font-black text-paper opacity-95 leading-none">
          VT
        </span>
      </div>

      {/* Cross-hatch texture (subtle) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hatch"
            x="0"
            y="0"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#16110D" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hatch)" />
      </svg>

      {/* Bottom-right caption */}
      <div className="absolute bottom-3 right-3 text-[10px] tracking-[0.25em] uppercase text-ink/50">
        [Photo placeholder]
      </div>
    </div>
  );
}
