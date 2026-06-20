'use client';
import { useEffect, useRef, useState } from 'react';

interface Props {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  style?: React.CSSProperties;
}

function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }

export function AnimatedNumber({ value, duration = 1000, format, className, style }: Props) {
  const [display, setDisplay] = useState(0);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const startVal = useRef<number>(0);

  useEffect(() => {
    startVal.current = display;
    startRef.current = performance.now();
    cancelAnimationFrame(frameRef.current);

    function step(now: number) {
      const elapsed = now - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      const current = Math.round(startVal.current + (value - startVal.current) * eased);
      setDisplay(current);
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    }

    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const text = format ? format(display) : display.toLocaleString();
  return <span className={`count-anim ${className ?? ''}`} style={style}>{text}</span>;
}
