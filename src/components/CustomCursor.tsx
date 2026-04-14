"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

export default function CustomCursor() {
  const { cursorState } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // The dot always tracks exactly to the pointer
  const dotConfig = { damping: 28, stiffness: 500, mass: 0.4 };
  const dotX = useSpring(mouseX, dotConfig);
  const dotY = useSpring(mouseY, dotConfig);

  // The label trails slightly behind for a natural feel
  const labelConfig = { damping: 22, stiffness: 280, mass: 0.6 };
  const labelX = useSpring(mouseX, labelConfig);
  const labelY = useSpring(mouseY, labelConfig);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.matchMedia("(pointer: fine)").matches);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const moveCursor = (e: MouseEvent) => {
      // Dot: centered on pointer
      mouseX.set(e.clientX - 6);
      mouseY.set(e.clientY - 6);
      if (!isVisible && isDesktop) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", checkViewport);
    };
  }, [mouseX, mouseY, isVisible, isDesktop]);

  if (!isDesktop) return null;

  return (
    <>
      {/* ── Small dot — always present ────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: cursorState.active ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-3 h-3 rounded-full bg-white mix-blend-difference" />
      </motion.div>

      {/* ── Handwritten label — appears on hover, no background ────────── */}
      {cursorState.active && (
        <motion.div
          className="fixed top-0 left-0 z-[9998] pointer-events-none"
          style={{
            // Offset so text appears slightly below-right of the dot
            x: labelX,
            y: labelY,
            translateX: 18,
            translateY: 14,
          }}
          initial={{ opacity: 0, rotate: -6, scale: 0.7 }}
          animate={{ opacity: isVisible ? 1 : 0, rotate: -6, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {/* SVG text with hand-drawn feel: slight roughness via stroke */}
          <span
            className="font-hand text-2xl whitespace-nowrap select-none"
            style={{
              color: "#EF4444",
              // Sketchy text-shadow to mimic ink bleed
              textShadow:
                "0.5px 0.5px 0 #b91c1c, -0.3px 0.3px 0 #dc2626",
              letterSpacing: "0.02em",
            }}
          >
            {cursorState.content}
          </span>
        </motion.div>
      )}
    </>
  );
}
