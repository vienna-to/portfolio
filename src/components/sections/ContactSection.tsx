import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowUpRight, Mail, Linkedin, FileDown } from 'lucide-react';
import { profile } from '@/data/profile';

const ease = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const signatureVariants: Variants = {
  hidden: { opacity: 0, rotate: 0, x: -20 },
  visible: {
    opacity: 1,
    rotate: -3,
    x: 0,
    transition: { duration: 0.7, ease, delay: 0.3 },
  },
};

export default function ContactSection() {
  const reduce = useReducedMotion();
  const initial = reduce ? 'visible' : 'hidden';
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative bg-red text-paper overflow-hidden"
    >
      {/* Layered accent shapes behind the type */}
      <span
        aria-hidden="true"
        className="absolute -top-20 -right-10 w-[420px] h-[420px] bg-ochre rotate-12 opacity-90 hidden md:block"
      />
      <span
        aria-hidden="true"
        className="absolute top-32 -left-16 w-[280px] h-[280px] bg-ink-blue -rotate-6 opacity-80 hidden md:block"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-40 right-1/3 w-32 h-32 bg-paper rotate-45 opacity-95 hidden lg:block"
      />

      {/* Backdrop label */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-12 text-center select-none whitespace-nowrap font-display font-black text-mega-2 leading-none tracking-tight text-paper/[0.07]"
      >
        CONTACT
      </span>

      <motion.div
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, margin: '-15% 0px -10% 0px' }}
        variants={containerVariants}
        className="relative z-10 mx-auto max-w-[1400px] px-6 py-28 lg:py-40"
      >
        <motion.p
          variants={itemVariants}
          className="text-[11px] tracking-[0.4em] uppercase font-semibold text-ochre mb-6"
        >
          05 / Contact
        </motion.p>

        <h2 className="font-display font-bold text-mega-2 leading-[0.9] tracking-tight max-w-[15ch] mb-10 lg:mb-14">
          <span className="block overflow-hidden">
            <motion.span variants={itemVariants} className="block">
              {profile.contactHeadline}
            </motion.span>
          </span>
        </h2>

        <motion.p
          variants={signatureVariants}
          className="font-script text-4xl lg:text-5xl text-ochre inline-block mb-12 lg:mb-16"
        >
          — Vienna
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 max-w-3xl"
        >
          <ContactButton
            href={`mailto:${profile.email}`}
            icon={<Mail size={20} strokeWidth={2} />}
            label="Email"
            value={profile.email}
          />
          <ContactButton
            href={profile.linkedin}
            icon={<Linkedin size={20} strokeWidth={2} />}
            label="LinkedIn"
            value="@viennato"
            external
          />
          <ContactButton
            href={profile.resumePath}
            icon={<FileDown size={20} strokeWidth={2} />}
            label="Resume"
            value="Download PDF"
            external
          />
        </motion.div>

        {/* Footer strip */}
        <motion.footer
          variants={itemVariants}
          className="mt-24 pt-8 border-t border-paper/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-paper/80 text-sm"
        >
          <p>
            &copy; {year} {profile.name}. {profile.location}.
          </p>
          <p className="font-script text-2xl text-ochre rotate-[-2deg]">
            {profile.established}
          </p>
        </motion.footer>
      </motion.div>
    </section>
  );
}

type ButtonProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
};

function ContactButton({ href, icon, label, value, external }: ButtonProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group relative bg-paper text-ink px-5 py-5 flex items-center gap-4 transition-all duration-200 hover:translate-y-[-3px] hover:shadow-[0_8px_0_-2px_rgba(22,17,13,0.95)]"
    >
      <span className="flex items-center justify-center w-11 h-11 rounded-full bg-red text-paper shrink-0">
        {icon}
      </span>
      <span className="flex flex-col leading-tight min-w-0">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ink/60">
          {label}
        </span>
        <span className="text-base font-semibold truncate">{value}</span>
      </span>
      <ArrowUpRight
        size={18}
        strokeWidth={2.5}
        className="ml-auto shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
