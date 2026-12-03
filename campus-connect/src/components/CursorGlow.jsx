import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * CursorGlow
 * Soft spotlight that follows the mouse on desktop (fine pointer) devices only.
 * Tweakable values:
 * - SPOTLIGHT_RADIUS: size of the radial glow in pixels (default: 420)
 * - SPOTLIGHT_OPACITY: overall visibility (uses --spotlight-color in index.css)
 */
const SPOTLIGHT_RADIUS = 420;

export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );
  const [pos, setPos] = useState({ x: -1000, y: -1000, visible: false });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const update = (e) => setIsFinePointer(e.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const enabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;

    function onMove(e) {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    }
    function onLeave() {
      setPos((p) => ({ ...p, visible: false }));
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className='cursor-glow'
      aria-hidden='true'
      style={{
        opacity: pos.visible ? 1 : 0,
        background: `radial-gradient(${SPOTLIGHT_RADIUS}px circle at ${pos.x}px ${pos.y}px, var(--spotlight-color), transparent 70%)`,
      }}
    />
  );
}
