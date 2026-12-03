import { motion, useReducedMotion } from 'framer-motion';

/**
 * ConfettiBurst
 * Lightweight flat-color paper confetti burst for success actions.
 * Tweakable values:
 * - PIECES: array of { x, y, rotate, color } trajectories
 */
const PIECES = [
  { x: -70, y: -60, rotate: -35, color: '#8b5e3c' },
  { x: 68, y: -64, rotate: 42, color: '#d9b99b' },
  { x: -90, y: -12, rotate: -70, color: '#cfe0c3' },
  { x: 92, y: -10, rotate: 65, color: '#e6b8a2' },
  { x: -55, y: 52, rotate: 28, color: '#f3dfb8' },
  { x: 58, y: 48, rotate: -48, color: '#111111' },
  { x: 0, y: -88, rotate: 18, color: '#8b5e3c' },
  { x: -24, y: -74, rotate: -22, color: '#f3dfb8' },
  { x: 26, y: -76, rotate: 30, color: '#cfe0c3' },
];

export default function ConfettiBurst({ active }) {
  const prefersReducedMotion = useReducedMotion();
  if (!active || prefersReducedMotion) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
      aria-hidden='true'
    >
      {PIECES.map((p, idx) => (
        <motion.span
          key={idx}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 10,
            height: 10,
            background: p.color,
            border: '2px solid #111111',
            borderRadius: 2,
          }}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            scale: [0, 1.1, 0.8],
            rotate: p.rotate,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
