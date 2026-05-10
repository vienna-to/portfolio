import type { Campaign } from '@/types/content';

type Props = {
  campaign: Campaign;
  /** Vertical span for masonry-style variation. */
  size?: 'sm' | 'md' | 'lg';
};

const categoryStyles: Record<Campaign['category'], { label: string; chip: string; tint: string }> = {
  social: {
    label: 'Social',
    chip: 'bg-red text-paper',
    tint: 'from-red/15 via-cream to-red/5',
  },
  event: {
    label: 'Event',
    chip: 'bg-ochre text-ink',
    tint: 'from-ochre/25 via-cream to-ochre/10',
  },
  brand: {
    label: 'Brand',
    chip: 'bg-ink-blue text-paper',
    tint: 'from-ink-blue/20 via-cream to-ink-blue/5',
  },
};

const aspectClass: Record<NonNullable<Props['size']>, string> = {
  sm: 'aspect-[4/3]',
  md: 'aspect-[3/4]',
  lg: 'aspect-[3/5]',
};

const isPlaceholder = (path: string) => path.startsWith('[') || path.startsWith('/src/');

export default function CampaignCard({ campaign, size = 'md' }: Props) {
  const style = categoryStyles[campaign.category];

  return (
    <article className="group relative bg-paper border-2 border-ink overflow-hidden transition-shadow hover:shadow-card">
      <div className={`relative ${aspectClass[size]} overflow-hidden border-b-2 border-ink`}>
        {isPlaceholder(campaign.image) ? (
          <div className={`w-full h-full bg-gradient-to-br ${style.tint} flex items-center justify-center`}>
            <span className="font-display text-mega-3 font-black text-ink/15 leading-none uppercase px-4 text-center">
              {style.label}
            </span>
          </div>
        ) : (
          <img
            src={campaign.image}
            alt={campaign.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <span
          className={`absolute top-3 left-3 inline-block px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase ${style.chip}`}
        >
          {style.label}
        </span>
      </div>

      <div className="p-5 space-y-2">
        <p className="text-[11px] tracking-[0.25em] uppercase text-ink/70">
          {campaign.type}
        </p>
        <h3 className="font-display text-xl font-bold leading-tight text-ink">
          {campaign.title}
        </h3>
        <p className="text-sm text-ink/70 leading-relaxed">{campaign.description}</p>
        {campaign.metric && (
          <p className="text-xs font-semibold text-red pt-1">{campaign.metric}</p>
        )}
        <ul className="flex flex-wrap gap-1.5 pt-2">
          {campaign.tools.map((t) => (
            <li key={t} className="text-[11px] px-2 py-0.5 bg-cream border border-ink/15">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
