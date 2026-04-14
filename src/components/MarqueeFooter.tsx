"use client";
import SketchButton from "@/components/SketchButton";

export default function MarqueeFooter() {
  return (
    <footer className="w-full pt-24 pb-16 bg-base overflow-x-clip relative">

      {/* Social links with elliptical sketch on hover */}
      <div className="max-w-7xl mx-auto px-6 mb-24 flex flex-col items-center">
        <p className="font-mono text-xs text-gray-600 tracking-widest uppercase mb-10">
          — Find me on
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          <SketchButton
            href="https://www.linkedin.com/in/shubhmallik/"
            external
            cursorText="Ping!"
            variant="ellipse"
            className="text-blue-400 hover:text-blue-300"
          >
            LinkedIn
          </SketchButton>

          <SketchButton
            href="/Resume_Kumar_shubham.pdf"
            external
            cursorText="Hire me!"
            variant="ellipse"
            className="text-yellow-400 hover:text-yellow-300"
          >
            Resume
          </SketchButton>

          <SketchButton
            href="https://github.com/shubhmallik"
            external
            cursorText="Stalk!"
            variant="ellipse"
            className="text-purple-400 hover:text-purple-300"
          >
            GitHub
          </SketchButton>
        </div>
      </div>

      {/* Infinite scroll email marquee */}
      <div className="w-full relative py-6 border-y border-white/10 overflow-hidden bg-[#111]">
        <div className="animation-marquee flex whitespace-nowrap w-max">
          {[...Array(2)].map((_, section) => (
            <div key={section} className="flex items-center">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={`${section}-${i}`}
                  className="mx-6 text-white text-xl md:text-3xl font-hand"
                >
                  shubh.mallik@gmail.com{" "}
                  <span className="text-accent mx-4 text-lg font-sans">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1200px] mx-auto px-6 mt-12 flex items-center justify-between text-gray-700 font-mono text-xs">
        <span>📍 Patna, India</span>
        <span>© {new Date().getFullYear()} Kumar Shubham</span>
      </div>
    </footer>
  );
}
