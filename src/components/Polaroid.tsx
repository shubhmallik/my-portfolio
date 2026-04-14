"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

export default function Polaroid({
  text = "Kumar Shubham",
  imageSrc,
  videoSrc,
  rotate = -4,
  priority = false,
  cursorText = "that's me!",
  className = ""
}: {
  text?: string;
  imageSrc?: string;
  videoSrc?: string;
  rotate?: number;
  priority?: boolean;
  cursorText?: string;
  className?: string;
}) {
  const { setCursorContent, resetCursor } = useCursor();

  return (
    <motion.div
      initial={{ rotate, scale: 0.9, opacity: 0 }}
      animate={{ rotate, scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05, rotate: rotate > 0 ? rotate + 2 : rotate - 2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onMouseEnter={() => setCursorContent(cursorText)}
      onMouseLeave={resetCursor}
      className={`relative bg-white p-3 pb-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] w-56 md:w-72 flex-shrink-0 origin-center border border-gray-200 ${className}`}
    >
      {/* Pink tape */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-pink-400/80 -rotate-3 z-10 shadow-sm mix-blend-multiply opacity-80" />

      {/* Media container */}
      <div className="w-full aspect-square bg-[#171717] overflow-hidden relative">
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt={text}
            fill
            sizes="(max-width: 768px) 224px, 288px"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-gray-500 font-hand text-xl px-4 text-center">{text}</span>
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="absolute bottom-2 left-0 w-full text-center">
        <span className="font-hand text-black text-lg opacity-70">{text}</span>
      </div>
    </motion.div>
  );
}
