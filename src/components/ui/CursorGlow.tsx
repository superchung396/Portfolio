import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

/** A soft spotlight that trails the pointer across the whole page. */
export function CursorGlow() {
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const x = useSpring(mx, { stiffness: 120, damping: 25 });
  const y = useSpring(my, { stiffness: 120, damping: 25 });
  const bg = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(124,247,212,0.07), transparent 45%)`;

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-30" style={{ background: bg }} />;
}
