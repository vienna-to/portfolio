import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import StickerBadge from '@/components/ui/StickerBadge';
import type { Project } from '@/types/content';

type Props = {
  project: Project;
  index: number;
};

const isPlaceholder = (path: string) => path.startsWith('[');

export default function ProjectCard({ project, index }: Props) {
  const [open, setOpen] = useState(false);
  const stickerColor = index % 2 === 0 ? 'red' : 'ochre';

  return (
    <article
      className={`group relative bg-cream border-2 border-ink transition-shadow ${
        open ? 'shadow-card' : 'hover:shadow-card'
      }`}
    >
      {/* Sticker badge */}
      <div className="absolute -top-3 -left-2 z-10">
        <StickerBadge color={stickerColor} rotate={index % 2 === 0 ? -6 : 5}>
          {project.category}
        </StickerBadge>
      </div>

      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink">
        {isPlaceholder(project.cover) ? (
          <CoverPlaceholder slug={project.slug} />
        ) : (
          <img
            src={project.cover}
            alt={project.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
      </div>

      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={`project-${project.slug}-detail`}
        className="w-full text-left p-6 lg:p-7 flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-red focus-visible:outline-offset-[-4px]"
      >
        <div>
          <h3 className="font-display font-bold text-2xl lg:text-3xl text-ink leading-tight mb-1">
            {project.title}
          </h3>
          <p className="text-sm text-ink/60">{project.role}</p>
        </div>
        <span
          className={`shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-ink text-ink transition-transform duration-300 ${
            open ? 'rotate-180 bg-red text-paper border-red' : 'bg-paper'
          }`}
          aria-hidden="true"
        >
          <ChevronDown size={20} strokeWidth={2.5} />
        </span>
      </button>

      {/* Expanded case study */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`project-${project.slug}-detail`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t-2 border-ink"
          >
            <CaseStudy project={project} />
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="p-6 lg:p-8 space-y-8 bg-paper">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        <CaseField label="Problem" body={project.problem} />
        <CaseField label="Approach" body={project.approach} />
      </div>

      <div className="grid grid-cols-2 gap-6 pb-1 border-b border-ink/10">
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-red font-semibold mb-2">
            Role
          </p>
          <p className="text-sm text-ink">{project.role}</p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-red font-semibold mb-2">
            Tools
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {project.tools.map((t) => (
              <li
                key={t}
                className="text-xs px-2 py-1 bg-cream border border-ink/15"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {project.images.map((img, i) => (
          <div
            key={i}
            className="aspect-[4/3] bg-cream border border-ink/15 overflow-hidden flex items-center justify-center"
          >
            {isPlaceholder(img) ? (
              <span className="text-[10px] tracking-widest uppercase text-ink/40 px-2 text-center">
                {img}
              </span>
            ) : (
              <img src={img} alt="" className="w-full h-full object-cover" />
            )}
          </div>
        ))}
      </div>

      <CaseField label="Outcome" body={project.outcome} accent />
    </div>
  );
}

function CaseField({
  label,
  body,
  accent = false,
}: {
  label: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div>
      <p className="text-[11px] tracking-[0.3em] uppercase text-red font-semibold mb-2">
        {label}
      </p>
      <p
        className={`leading-relaxed text-ink ${
          accent ? 'text-lg lg:text-xl font-display' : 'text-base'
        }`}
      >
        {body}
      </p>
    </div>
  );
}

function CoverPlaceholder({ slug }: { slug: string }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-ochre/30 via-cream to-red/15">
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-mega-3 font-black text-ink/15 leading-none uppercase">
          {slug.replace(/-/g, ' ')}
        </span>
      </div>
      <div className="absolute bottom-3 left-3 text-[10px] tracking-[0.25em] uppercase text-ink/45">
        [Cover placeholder]
      </div>
    </div>
  );
}
