import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagneticButton
 * Adds a subtle magnetic pull toward the cursor on hover (desktop only).
 *
 * Tweakable values:
 * - strength: how far the button shifts toward the cursor (default: 0.22)
 */
export default function MagneticButton({
  children,
  className = 'btn btn-primary',
  strength = 0.22,
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    if (prefersReducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22, mass: 0.5 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
