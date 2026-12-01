import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import styles from './SparkleBurst.module.css';

const COLORS = [
  'var(--sparkle-lavender)',
  'var(--sparkle-mint)',
  'var(--sparkle-peach)',
  'var(--sparkle-sky)',
  'var(--sparkle-primary)',
];

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  rotate: number;
}

let particleId = 0;

interface SparkleBurstProps {
  trigger: number;
}

export function SparkleBurst({ trigger }: SparkleBurstProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (reducedMotion || trigger === 0) return;

    const next: Particle[] = Array.from({ length: 14 }, () => ({
      id: particleId++,
      x: 20 + Math.random() * 60,
      y: 15 + Math.random() * 55,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotate: Math.random() * 360,
    }));
    setParticles(next);

    const timer = window.setTimeout(() => setParticles([]), 950);
    return () => window.clearTimeout(timer);
  }, [trigger, reducedMotion]);

  if (particles.length === 0) return null;

  return (
    <div className={styles.burst} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={styles.particle}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
            ['--spin' as string]: `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}