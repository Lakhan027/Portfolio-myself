'use client';

import { useEffect, useRef } from 'react';
import { useMotionValue, animate, useInView } from 'framer-motion';

interface Props {
  target: number;
  decimals?: number;
}

export function AnimatedCounter({ target, decimals = 0 }: Props) {
  const count = useMotionValue(0);
  const ref   = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, target, {
      duration: 2,
      ease: 'easeOut',
      onUpdate(v) {
        if (ref.current) {
          ref.current.textContent = decimals > 0 ? v.toFixed(decimals) : Math.floor(v).toString();
        }
      },
    });
    return controls.stop;
  }, [inView, count, target, decimals]);

  return <span ref={ref}>0</span>;
}
