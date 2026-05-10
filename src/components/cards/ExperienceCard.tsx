import type { Experience } from '@/types/content';

type Props = {
  entry: Experience;
};

export default function ExperienceCard({ entry }: Props) {
  if (entry.variant === 'compact') return <CompactCard entry={entry} />;
  return <FullCard entry={entry} />;
}

function FullCard({ entry }: { entry: Experience }) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 border-b-2 border-ink/15">
      <div className="lg:col-span-3">
        <p className="font-display text-3xl lg:text-4xl font-bold text-red leading-none">
          {entry.dateRange.split('—')[0].trim()}
        </p>
        <p className="text-sm text-ink/60 mt-1">{entry.dateRange}</p>
      </div>
      <div className="lg:col-span-9">
        <h3 className="font-display text-2xl lg:text-3xl font-bold text-ink leading-tight mb-1">
          {entry.role}
        </h3>
        <p className="text-base text-ink/80 mb-4 italic">{entry.organization}</p>
        <p className="text-base text-ink/75 leading-relaxed mb-5 max-w-2xl">
          {entry.description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <li
              key={tag}
              className="text-xs px-3 py-1 bg-cream border border-ink/20 text-ink"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CompactCard({ entry }: { entry: Experience }) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 py-6 border-b border-ink/10">
      <div className="lg:col-span-3">
        <p className="text-sm font-semibold text-red">{entry.dateRange}</p>
      </div>
      <div className="lg:col-span-9">
        <h3 className="font-display text-xl font-bold text-ink">
          {entry.role}
          <span className="text-ink/60 italic font-normal text-base ml-2">
            — {entry.organization}
          </span>
        </h3>
        <p className="text-sm text-ink/70 mt-1 max-w-2xl">{entry.description}</p>
        <ul className="flex flex-wrap gap-1.5 mt-2">
          {entry.tags.map((tag) => (
            <li key={tag} className="text-[11px] text-ink/60">
              · {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
