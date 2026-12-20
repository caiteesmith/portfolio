import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, SunMedium } from "lucide-react";
import Button from "@/components/ui/Button";

// Sun and moon swap with a spin, and a few stars twinkle in when switching to dark.
const STARS = [
  { x: -14, y: -10, s: 9, d: 0 },
  { x: 16, y: -12, s: 7, d: 0.06 },
  { x: -18, y: 10, s: 6, d: 0.12 },
  { x: 18, y: 12, s: 8, d: 0.04 },
  { x: 2, y: -18, s: 6, d: 0.1 },
];

export default function ThemeToggle({ dark, setDark }) {
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    if (!dark) setBurst((b) => b + 1);
    setDark((d) => !d);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative overflow-visible"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={reduce ? false : { rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="inline-flex"
        >
          {dark ? <Moon className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>

      {!reduce && burst > 0 && (
        <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STARS.map((st, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 text-amber-300"
              style={{ fontSize: st.s, x: st.x, y: st.y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.6] }}
              transition={{ duration: 0.9, delay: st.d, ease: "easeOut" }}
            >
              ✦
            </motion.span>
          ))}
        </span>
      )}
    </Button>
  );
}
