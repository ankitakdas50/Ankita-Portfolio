"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const isPointerRef = useRef(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion) return;

    document.body.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);

      const target = e.target as HTMLElement;
      const nextIsPointer = !!target.closest("a, button, [data-cursor='pointer']");
      if (isPointerRef.current !== nextIsPointer) {
        isPointerRef.current = nextIsPointer;
        setIsPointer(nextIsPointer);
      }
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-cyan-400/70 mix-blend-difference"
      style={{ x: springX, y: springY }}
      animate={{
        scale: isPointer ? 1.8 : 1,
        backgroundColor: isPointer ? "rgba(6,182,212,0.4)" : "rgba(6,182,212,0)",
      }}
      transition={{ duration: 0.2 }}
    />
  );
}
