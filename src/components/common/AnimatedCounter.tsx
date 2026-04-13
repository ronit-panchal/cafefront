import { useEffect, useRef, useState } from 'react';

type AnimatedCounterProps = {
  value: number;
  suffix: string;
  label: string;
};

export function AnimatedCounter({ value, suffix, label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const duration = 1400;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setCount(Math.floor(progress * value));
          if (progress < 1) window.requestAnimationFrame(tick);
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="glass-panel p-6 text-center">
      <div className="font-display text-4xl text-accentSoft sm:text-5xl">
        {count}
        {suffix}
      </div>
      <p className="mt-3 text-sm text-muted">{label}</p>
    </div>
  );
}
