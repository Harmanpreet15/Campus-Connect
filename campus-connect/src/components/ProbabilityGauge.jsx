import { motion, useReducedMotion } from 'framer-motion';

/**
 * ProbabilityGauge
 * Simple 2D animated SVG circular gauge colored amber-to-green by score.
 *
 * Tweakable values:
 * - SIZE / STROKE: SVG ring dimensions
 * - ANIMATION_DURATION: ring fill duration in seconds (default: 0.85)
 */
const SIZE = 190;
const STROKE = 12;
const ANIMATION_DURATION = 0.85;

function getScoreMeta(score) {
  if (score >= 70) {
    return {
      color: 'var(--success)',
      message: 'Strong profile! Your metrics point to high placement readiness.',
    };
  }
  if (score >= 45) {
    return {
      color: 'var(--accent-amber)',
      message: 'Solid foundation. Extra projects or internships can boost this further.',
    };
  }
  return {
    color: 'var(--error)',
    message: 'Keep building — focus on coding practice and hands-on projects.',
  };
}

export default function ProbabilityGauge({ percent, label }) {
  const prefersReducedMotion = useReducedMotion();
  const radius = (SIZE - STROKE) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const targetOffset = circumference - (clamped / 100) * circumference;
  const meta = getScoreMeta(clamped);

  return (
    <div style={{ textAlign: 'center' }} role='img' aria-label={`${clamped}% chance: ${label}`}>
      <div className='gauge-wrap'>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={radius}
            fill='none'
            stroke='var(--border-subtle)'
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={radius}
            fill='none'
            stroke={meta.color}
            strokeWidth={STROKE}
            strokeLinecap='round'
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: prefersReducedMotion ? targetOffset : circumference }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={{
              duration: prefersReducedMotion ? 0 : ANIMATION_DURATION,
              ease: 'easeOut',
            }}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </svg>

        <div className='gauge-center'>
          <span className='gauge-percent' style={{ color: meta.color }}>
            {clamped}%
          </span>
          <span className='gauge-caption'>{label}</span>
        </div>
      </div>

      <p className='muted' style={{ margin: '0 0 10px' }}>
        {meta.message}
      </p>
    </div>
  );
}
