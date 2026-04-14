"use client";
import Link from "next/link";
import SketchButton from "@/components/SketchButton";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0A0A0A]/70 backdrop-blur-md border-b border-white/10 px-6">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between py-3">

        {/* Logo */}
        <Link href="#home" className="font-hand text-5xl text-white tracking-tighter">
          ks
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-2 font-hand text-2xl text-gray-400">
          <SketchButton href="#about" variant="ellipse" cursorText="About me">
            About
          </SketchButton>
          <SketchButton href="#works" variant="ellipse" cursorText="My work">
            Works
          </SketchButton>
          <SketchButton href="#contact" variant="ellipse" cursorText="Say hi!">
            Contact
          </SketchButton>
          <SketchButton
            href="/Resume_Kumar_shubham.pdf"
            external
            variant="ellipse"
            cursorText="Hire me!"
            className="text-white"
          >
            Resume
          </SketchButton>
        </nav>

      </div>
    </header>
  );
}
