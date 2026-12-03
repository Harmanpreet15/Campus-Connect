import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * StickerCursor
 * Custom flat sticker-dot cursor on desktop only (disabled on touch devices and reduced motion).
 *
 * Tweakable values:
 * - BASE_SIZE: default cursor diameter in px (default: 18)
 * - HOVER_SIZE: enlarged cursor diameter over clickable elements (default: 34)
 */
const BASE_SIZE = 18;
const HOVER_SIZE = 34;

export default function StickerCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false, hovering: false });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const onChange = (e) => setIsFinePointer(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const enabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;

    function onMove(e) {
      const target = e.target;
      const isClickable =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, select, [role="button"], .draggable-sticker'));
      setCursor({ x: e.clientX, y: e.clientY, visible: true, hovering: isClickable });
    }

    function onLeave() {
      setCursor((prev) => ({ ...prev, visible: false }));
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = cursor.hovering ? HOVER_SIZE : BASE_SIZE;

  return (
    <div
      className={`sticker-cursor ${cursor.hovering ? 'pointer-hover' : ''}`}
      aria-hidden='true'
      style={{
        width: size,
        height: size,
        opacity: cursor.visible ? 1 : 0,
        transform: `translate3d(${cursor.x - size / 2}px, ${cursor.y - size / 2}px, 0)`,
      }}
    />
  );
}
