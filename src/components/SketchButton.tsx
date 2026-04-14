"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

type Variant = "rect" | "ellipse";

interface SketchButtonProps {
  href?: string;
  children: React.ReactNode;
  external?: boolean;
  cursorText?: string;
  variant?: Variant;
  /** Render a <button type="submit"> instead of an <a> */
  asButton?: boolean;
  className?: string;
}

// ── SVG paths ─────────────────────────────────────────────────────────────────
// Both paths are drawn in a 220×72 viewBox. The rect overshoots its start
// point; the ellipse is deliberately non-symmetric for a hand-drawn feel.
const PATHS: Record<Variant, string> = {
  rect:
    "M 18 8 Q 12 4 22 4 L 196 4 Q 218 4 218 18 L 218 54 Q 218 68 202 68 L 20 68 Q 4 68 4 54 L 4 18 Q 4 6 18 8 Z M 18 8 L 22 6",
  ellipse:
    "M 16 36 Q 12 6 110 5 Q 208 4 210 36 Q 212 66 110 67 Q 10 68 16 36 Z M 16 38 Q 13 32 19 28",
};

export default function SketchButton({
  href,
  children,
  external = false,
  cursorText = "Go!",
  variant = "rect",
  asButton = false,
  className = "",
}: SketchButtonProps) {
  const { setCursorContent, resetCursor } = useCursor();
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Magnetic tilt ─────────────────────────────────────────────────────────
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 16);
    rawY.set(((e.clientY - rect.top - rect.height / 2) / rect.height) * 10);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    setCursorContent(cursorText);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
    resetCursor();
  };

  const path = PATHS[variant];

  // ── Shared inner content ─────────────────────────────────────────────────
  const innerClass = `relative inline-flex items-center gap-2 px-8 py-4 font-hand text-2xl text-white z-10 select-none ${className}`;

  const sketchAnim = hovered
    ? {
        pathLength: 1,
        opacity: 1,
        strokeDashoffset: [0, 2, -2, 1, -1, 0],
      }
    : { pathLength: 0, opacity: 0 };

  const sketchTransition = hovered
    ? {
        pathLength: { duration: 0.45, ease: "easeOut" as const },
        opacity: { duration: 0.1 },
        strokeDashoffset: {
          duration: 0.3,
          delay: 0.45,
          repeat: Infinity,
          repeatType: "mirror" as const,
          ease: "easeInOut" as const,
        },
      }
    : {
        pathLength: { duration: 0.2 },
        opacity: { duration: 0.15 },
      };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="relative inline-block"
    >
      {/* ── SVG sketch ring ─────────────────────────────────────────── */}
      <svg
        viewBox="0 0 222 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute pointer-events-none overflow-visible"
        style={{
          left: "-6px",
          top: "-6px",
          width: "calc(100% + 12px)",
          height: "calc(100% + 12px)",
        }}
      >
        {/* Ghost ring — always faintly visible */}
        <path
          d={path}
          stroke="#EF4444"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.12}
        />
        {/* Animated draw-on ring */}
        <motion.path
          d={path}
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={sketchAnim}
          transition={sketchTransition}
        />
      </svg>

      {/* ── Element: <a> or <button> ────────────────────────────────── */}
      {asButton ? (
        <motion.button
          type="submit"
          animate={hovered ? { scale: 1.03 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={innerClass}
        >
          {children}
        </motion.button>
      ) : (
        <motion.a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          animate={hovered ? { scale: 1.03 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={innerClass}
        >
          {children}
        </motion.a>
      )}
    </motion.div>
  );
}
