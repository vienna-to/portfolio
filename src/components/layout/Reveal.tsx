import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Delay in seconds before this element animates in. */
  delay?: number;
  /** Pixel y-offset to translate from. Default 24. */
  y?: number;
  /** Animation duration in seconds. Default 0.6. */
  duration?: number;
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
  className,
}: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -5% 0px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
