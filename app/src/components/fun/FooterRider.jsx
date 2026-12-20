import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function FooterRider() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [ride, setRide] = useState(false);

  useEffect(() => {
    if (reduce || !ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRide(true); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div ref={ref} aria-hidden="true" className="relative h-9 overflow-hidden mb-2 select-none">
      {ride && (
        <>
          <span className="cs-rider absolute bottom-0 text-2xl leading-none">🏍️</span>
          <span className="cs-cat absolute bottom-0 text-xl leading-none">🐈</span>
        </>
      )}
    </div>
  );
}