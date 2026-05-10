import SectionHeading from '@/components/layout/SectionHeading';
import Reveal from '@/components/layout/Reveal';
import ExperienceCard from '@/components/cards/ExperienceCard';
import { experience } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-paper py-24 lg:py-32 px-6 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading kicker="03 / Track Record" backdrop="EXPERIENCE">
            Experience
          </SectionHeading>
        </Reveal>

        <div>
          {experience.map((entry, i) => (
            <Reveal key={`${entry.organization}-${i}`} delay={i * 0.06} y={16}>
              <ExperienceCard entry={entry} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
