import type { Stat } from '@/types/content';

type Props = {
  stat: Stat;
  number: string;
  accent: 'red' | 'ochre' | 'ink-blue' | 'ink';
};

const accentColor: Record<Props['accent'], string> = {
  red: 'text-red',
  ochre: 'text-ochre',
  'ink-blue': 'text-ink-blue',
  ink: 'text-ink',
};

const accentBorder: Record<Props['accent'], string> = {
  red: 'border-red',
  ochre: 'border-ochre',
  'ink-blue': 'border-ink-blue',
  ink: 'border-ink',
};

export default function StatCard({ stat, number, accent }: Props) {
  return (
    <article
      className={`relative bg-paper border-2 ${accentBorder[accent]} p-6 lg:p-8 flex flex-col justify-between min-h-[220px]`}
    >
      <p
        className={`text-[11px] tracking-[0.4em] uppercase font-bold ${accentColor[accent]}`}
      >
        {number}
      </p>

      <div className="mt-6">
        <p
          className={`font-display font-black leading-[0.9] tracking-tight text-[clamp(2.5rem,7vw,5.5rem)] ${accentColor[accent]}`}
        >
          {stat.value}
        </p>
        <p className="mt-3 text-sm lg:text-base leading-snug text-ink/80">
          {stat.label}
        </p>
      </div>
    </article>
  );
}
