import SectionHeading from '@/components/layout/SectionHeading';
import Reveal from '@/components/layout/Reveal';
import ProjectCard from '@/components/cards/ProjectCard';
import { projects } from '@/data/projects';

export default function DesignWorkSection() {
  return (
    <section
      id="design-work"
      className="relative bg-paper py-24 lg:py-32 px-6 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionHeading kicker="01 / Portfolio" backdrop="DESIGN WORK">
            Design Work
          </SectionHeading>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
