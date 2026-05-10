import { AnimatePresence, motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { useScrolledPastHero } from '@/hooks/useScrolledPastHero';

export default function FloatingContactCTA() {
  const visible = useScrolledPastHero();

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-ink text-paper pl-4 pr-5 py-3 rounded-full shadow-card hover:bg-red transition-colors group"
          aria-label="Jump to contact section"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-red text-paper group-hover:bg-paper group-hover:text-red transition-colors">
            <Mail size={14} strokeWidth={2.5} />
          </span>
          <span className="text-sm font-medium tracking-wide">Let's talk</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
