import { CheckCircle2 } from 'lucide-react';

type Props = {
  available?: boolean;
};

export default function Badge({ available = true }: Props) {
  if (!available) return null;

  return (
    <div className="inline-flex items-center gap-3 bg-paper border border-ink/10 rounded-2xl px-5 py-3.5 shadow-card">
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red/10">
        <CheckCircle2 size={18} className="text-red" strokeWidth={2.5} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] tracking-wider uppercase text-ink/60">
          Available for
        </span>
        <span className="text-sm font-semibold text-ink">New Projects</span>
      </span>
    </div>
  );
}
