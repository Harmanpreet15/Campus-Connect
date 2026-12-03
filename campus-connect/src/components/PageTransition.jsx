import { motion, useReducedMotion } from 'framer-motion';

/**
 * PageTransition
 * Subtle 2D fade-up transition between routes.
 * Tweak `DURATION` or `OFFSET_Y` to adjust pacing.
 */
const DURATION = 0.25;
const OFFSET_Y = 10;

export default function PageTransition({ children }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: OFFSET_Y }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -OFFSET_Y }}
      transition={{ duration: DURATION, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
