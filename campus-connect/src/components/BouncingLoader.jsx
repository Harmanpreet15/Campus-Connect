import { motion, useReducedMotion } from 'framer-motion';

/**
 * BouncingLoader
 * Playful bouncing sticker shown while free-tier backends wake up (30-60s).
 */
export default function BouncingLoader({
  label = 'Waking up the server...',
  subtext = 'Free-tier backends can take 30–60 seconds on the first request. Hang tight!',
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className='poster-state-card' role='status' aria-live='polite'>
      <motion.div
        className='bouncing-sticker'
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [-2, 2, -2] }
        }
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      >
        {label}
      </motion.div>
      <p className='muted' style={{ margin: 0 }}>
        {subtext}
      </p>
    </div>
  );
}
