import { type ReactNode } from 'react';

type Color = 'red' | 'ochre' | 'ink-blue' | 'paper';

type Props = {
  children: ReactNode;
  color?: Color;
  rotate?: number;
};

const colorClasses: Record<Color, string> = {
  red: 'bg-red text-paper border-ink',
  ochre: 'bg-ochre text-ink border-ink',
  'ink-blue': 'bg-ink-blue text-paper border-ink',
  paper: 'bg-paper text-ink border-ink',
};

export default function StickerBadge({
  children,
  color = 'ochre',
  rotate = -6,
}: Props) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-[11px] font-bold tracking-wider uppercase border-2 shadow-sticker group-hover:animate-wiggle ${colorClasses[color]}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
