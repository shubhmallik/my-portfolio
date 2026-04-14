"use client";
import Polaroid from "./Polaroid";

export default function About() {
  return (
    <section id="about" className="w-full bg-base py-32 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* Section label */}
        <p className="font-mono text-xs text-gray-600 tracking-widest uppercase mb-16">
          — About Me
        </p>

        {/*
          3-column grid on large screens:
          [LEFT POLAROID]  [MAIN TEXT]  [RIGHT POLAROID]
          On mobile/tablet: only the text column is shown and polaroids collapse.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-12 items-start">

          {/* ── Left Polaroid ─────────────────────────────────── */}
          <div className="hidden lg:flex justify-center pt-10">
            <Polaroid text="IIT Patna Days" imageSrc="/me/iit.jpg" rotate={-6} cursorText="me at IIT" />
          </div>

          {/* ── Main Text ─────────────────────────────────────── */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-hand text-yellow-400 leading-relaxed">
              Hi, I'm Kumar Shubham —{" "}
              <span className="text-white">Co-Founder &amp; Sr. Backend Engineer</span>{" "}
              based in 📍 Patna, India.
            </h2>

            <p className="text-lg text-gray-400 leading-relaxed">
              I'm a backend-focused engineer pursuing my{" "}
              <span className="font-hand italic text-gray-200 text-xl">MCA from IIT Patna &amp; IIIT Ranchi</span>{" "}
              (CGPA 9.55), while shipping production-grade systems professionally.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              I co-founded{" "}
              <span className="text-green-400 font-semibold">Syskool.com</span> — an EdTech platform
              that scaled to <span className="text-white font-semibold">4.5M+ followers</span> across
              social channels. I've since worked on influencer platforms, AI security engines, and
              no-code site builders.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              My core stack is{" "}
              <span className="font-hand italic text-gray-200 text-xl">Node.js · PostgreSQL · Redis · Docker · AWS</span>
              , with growing work in{" "}
              <span className="font-hand italic text-gray-200 text-xl">RAG · LangChain · OpenAI</span>.
            </p>

            {/* Skills chips */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Redis",
                "Docker", "AWS", "Next.js", "LangChain", "WebSocket"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 text-sm bg-surface border border-gray-700 text-gray-300 rounded-full font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right Polaroid ────────────────────────────────── */}
          <div className="hidden lg:flex justify-center pt-24">
            <Polaroid text="Building things" imageSrc="/me/working.jpg" rotate={7} cursorText="me working" />
          </div>

        </div>
      </div>
    </section>
  );
}
