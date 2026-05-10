import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ScrollIndicator from '@/components/ui/ScrollIndicator';
import HeroVisual from './HeroVisual';
import { profile } from '@/data/profile';

const ease = [0.16, 1, 0.3, 1];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const visualVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: 0.15 },
  },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, rotate: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.5, ease, delay: 0.7 },
  },
};

export default function HeroSection() {
  const reduce = useReducedMotion();
  const initial = reduce ? 'visible' : 'hidden';

  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="relative bg-paper overflow-hidden"
    >
      {/* Top label strip — repeats discipline labels */}
      <div className="border-y border-ink/10">
        <div className="mx-auto max-w-[1400px] px-6 py-3">
          <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[11px] tracking-[0.3em] uppercase text-ink/70">
            {profile.disciplineLabels.map((label, idx) => (
              <span key={label} className="flex items-center gap-6">
                {label}
                {idx < profile.disciplineLabels.length - 1 && (
                  <span className="text-red" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>

      <motion.div
        initial={initial}
        animate="visible"
        variants={containerVariants}
        className="relative mx-auto max-w-[1400px] px-6 pt-12 pb-20 lg:pt-16 lg:pb-28"
      >
        {/* Greeting label */}
        <motion.p
          variants={itemVariants}
          className="text-[11px] tracking-[0.4em] uppercase text-red font-semibold mb-6"
        >
          Greetings
        </motion.p>

        {/* Desktop / Tablet layout: 12-col grid with type overlapping photo */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-end">
          {/* Left column: title, bio, CTAs (occupies cols 1-7) */}
          <div className="lg:col-span-7 lg:row-start-1">
            <h1
              id="hero-name"
              className="font-display font-bold text-mega-1 text-ink leading-[0.85] tracking-tight"
            >
              <span className="block overflow-hidden">
                <motion.span variants={itemVariants} className="block">
                  Vienna
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={itemVariants} className="block text-red">
                  To
                </motion.span>
              </span>
            </h1>

            <motion.div variants={itemVariants} className="mt-8 lg:mt-10 max-w-xl">
              <p className="font-display text-2xl lg:text-3xl text-ink/85 mb-6">
                {profile.title}
              </p>
              <p className="text-base lg:text-lg leading-relaxed text-ink/75">
                {profile.bio}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button variant="primary" href="#design-work" icon="down">
                View My Work
              </Button>
              <Button variant="secondary" href="#contact">
                Get in Touch
              </Button>
            </motion.div>

            {/* Footer labels — location + Est. 2022 script */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-baseline gap-6"
            >
              <span className="text-[11px] tracking-[0.3em] uppercase text-ink/60">
                {profile.location}
              </span>
              <span className="font-script text-3xl text-red rotate-[-3deg] inline-block">
                {profile.established}
              </span>
            </motion.div>
          </div>

          {/* Right column: photo placeholder + availability badge (cols 8-12) */}
          <div className="relative mt-12 lg:mt-0 lg:col-span-5 lg:row-start-1">
            <div className="relative">
              {profile.availableForWork && (
                <motion.div
                  variants={badgeVariants}
                  className="absolute -top-4 -right-2 lg:-top-2 lg:-right-6 z-20"
                >
                  <Badge available />
                </motion.div>
              )}
              <motion.div variants={visualVariants}>
                <HeroVisual />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-6"
        >
          <ScrollIndicator />
        </motion.div>
      </motion.div>

      {/* Mobile-only scroll indicator */}
      <div className="flex lg:hidden justify-center pb-10">
        <ScrollIndicator />
      </div>
    </section>
  );
}
