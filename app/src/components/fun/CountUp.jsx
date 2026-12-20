import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Animates the number inside a stat like "$60K/yr", "80%+", or "13+ yrs".
export default function CountUp({ value, duration = 1200, className = "" }) {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const hasNumber = Boolean(match);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!hasNumber || !inView || reduce) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target, duration, hasNumber]);

  if (!match) return <strong className={className}>{value}</strong>;
  const shown = reduce ? target : n;
  return (
    <strong ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">
        {match[1]}{shown}{match[3]}
      </span>
    </strong>
  );
}
