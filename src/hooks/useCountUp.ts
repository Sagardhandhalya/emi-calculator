import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const DURATION_MS = 420;

export function useCountUp(target: number): number {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(target);
  const frameRef = useRef<number>();
  const startRef = useRef<{ from: number; start: number } | null>(null);

  useEffect(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    if (reducedMotion || !Number.isFinite(target)) {
      setDisplay(target);
      return;
    }

    const from = display;
    startRef.current = { from, start: performance.now() };

    const tick = (now: number) => {
      const start = startRef.current;
      if (!start) return;
      const t = Math.min(1, (now - start.start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(start.from + (target - start.from) * eased);
      if (t < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- animate from latest display when target changes
  }, [target, reducedMotion]);

  return display;
}
