import SectionHeading from '@/components/layout/SectionHeading';
import Reveal from '@/components/layout/Reveal';
import StatCard from '@/components/cards/StatCard';
import { stats } from '@/data/stats';

const ACCENTS = ['red', 'ochre', 'ink-blue', 'ink'] as const;

export default function WhyMeSection() {
  return (
    <section
      id="why-me"
      className="relative bg-cream py-24 lg:py-32 px-6 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionHeading kicker="04 / Why Me" backdrop="WHY ME">
            The receipts.
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="max-w-2xl text-base lg:text-lg text-ink/75 leading-relaxed mb-12 lg:mb-16">
            Numbers, not adjectives. Here's what I've actually shipped — and what
            you'd be hiring.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <StatCard
                stat={stat}
                number={String(i + 1).padStart(2, '0')}
                accent={ACCENTS[i % ACCENTS.length]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
