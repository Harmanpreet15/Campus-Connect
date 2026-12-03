import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * StatCard
 * Flat 2D dark card with big amber number and animated count-up on scroll-in.
 *
 * Tweakable values:
 * - COUNT_DURATION: count-up duration in seconds (default: 0.7)
 */
const COUNT_DURATION = 0.7;

export default function StatCard({ label, value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const numericTarget = typeof value === 'number' ? value : Number(value) || 0;
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const controls = animate(0, numericTarget, {
      duration: COUNT_DURATION,
      ease: 'easeOut',
      onUpdate: (latest) => setAnimatedValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [numericTarget, inView, prefersReducedMotion]);

  const displayValue = prefersReducedMotion ? numericTarget : animatedValue;

  return (
    <div ref={ref} className='stat-card'>
      <h2 className='stat-value'>{displayValue}</h2>
      <p>{label}</p>
    </div>
  );
}
