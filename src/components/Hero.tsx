"use client";
import Polaroid from "./Polaroid";
import SketchButton from "./SketchButton";
import { motion } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

export default function Hero() {
  const { setCursorContent, resetCursor } = useCursor();

  return (
    <section
      id="home"
      className="min-h-screen w-full relative flex items-center px-6 lg:px-20 pt-28 pb-16"
    >
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 items-center">

          {/* ── Left: Text ────────────────────────────────── */}
          <div>
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-hand text-2xl text-gray-500 mb-6"
            >
              Hi, I'm Shubham 👋
            </motion.p>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              onMouseEnter={() => setCursorContent("Nice!")}
              onMouseLeave={resetCursor}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold text-text leading-[1.1] tracking-tight mb-10"
            >
              building{" "}
              <span className="text-white relative inline-block">
                scalable backends
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-accent rounded-full" />
              </span>{" "}
              that power products at scale.
            </motion.h1>

            {/* Subtitle row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 text-xs font-mono tracking-widest text-gray-500 uppercase mb-14"
            >
              <span className="text-white font-hand text-2xl normal-case">Sr. Backend Engineer</span>
              <span className="text-gray-700">—</span>
              <span>
                Previously{" "}
                <span className="text-green-400">Syskool</span>
                {" · "}
                <span className="text-yellow-400">Influence-Sync</span>
                {" · "}
                <span className="text-blue-400">Webrly</span>
              </span>
              <span className="text-gray-700">—</span>
              <span>📍 Patna, India</span>
            </motion.div>

            {/* CTAs — hand-drawn sketch buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap gap-8 items-center"
            >
              <SketchButton href="#works" cursorText="Let's go!">
                View My Work →
              </SketchButton>
              <SketchButton href="/Resume_Kumar_shubham.pdf" external cursorText="Hire me!">
                Download Resume ↓
              </SketchButton>
            </motion.div>
          </div>

          {/* ── Right: Polaroid photo ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex justify-center"
            onMouseEnter={() => setCursorContent("Drag me!")}
            onMouseLeave={resetCursor}
          >
            <Polaroid text="Kumar Shubham" imageSrc="/me/profile_pic.jpg" rotate={-4} priority cursorText="that's me!" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
