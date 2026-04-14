"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

const projects = [
  {
    domain: "syskool.com",
    title: "Scaling EdTech to 4.5M+ followers.",
    gradient: "from-green-700 to-teal-700",
    image: "/projects/syskool.png",
    cursor: "View Project",
    year: "2015 – 2022",
    type: "EdTech · Full Stack"
  },
  {
    domain: "influence-sync",
    title: "A marketplace connecting influencers and brands.",
    gradient: "from-blue-700 to-purple-700",
    image: "/projects/influence-sync.jpg",
    cursor: "View Project",
    year: "Jun 2024 – Nov 2024",
    type: "Freelance · Backend"
  },
  {
    domain: "webrly.com",
    title: "Real-time no-code site builder backed by Socket.io.",
    gradient: "from-pink-700 to-orange-700",
    image: "/projects/Webrly.png",
    cursor: "View Project",
    year: "Jan 2024 – Apr 2024",
    type: "SaaS · Backend"
  },
  {
    domain: "OlaAI.com",
    title: "AI security engine with 85%+ accuracy using RAG & vector search.",
    gradient: "from-teal-700 to-sky-700",
    image: "/projects/olaAI.jpg",
    cursor: "Coming Soon",
    year: "Apr 2025 – Jul 2025",
    type: "AI · RAG"
  }
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { setCursorContent, resetCursor } = useCursor();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
  };

  const topOffset = `${8 + index * 6}vh`;

  return (
    <div
      className="w-full"
      style={{
        position: "sticky",
        top: topOffset,
        zIndex: 10 + index,
        marginBottom: index < projects.length - 1 ? "60vh" : "20vh",
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setCursorContent(project.cursor)}
        onMouseLeave={handleMouseLeave}
        className={`relative w-full max-w-[1200px] mx-auto h-[480px] md:h-[600px] bg-gradient-to-br ${project.gradient} shadow-[0_40px_80px_rgba(0,0,0,0.6)] stamp-mask`}
        style={{ perspective: 1200 }}
      >
        {/* Dark gradient scrim — keeps left-side text readable over any screenshot */}
        <div className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 45%, transparent 70%)" }}
        />

        {/* Text overlay — sits above scrim */}
        <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-between z-20 pointer-events-none">
          <div>
            {/* Domain pill */}
            <span className="inline-block font-mono text-xs tracking-widest uppercase bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full mb-4">
              {project.domain}
            </span>
            <p className="text-white/50 font-mono text-[10px] tracking-[0.3em] uppercase mb-4">
              {project.year} &nbsp;/&nbsp; {project.type}
            </p>
            <h3 className="text-2xl md:text-4xl font-bold text-white max-w-sm leading-[1.2] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {project.title}
            </h3>
          </div>
        </div>

        {/* 3-D tilting screenshot mockup */}
        <motion.div
          style={{ rotateX, rotateY, z: 100 }}
          className="absolute bottom-[-12%] right-[-5%] md:right-[3%] md:bottom-[-3%] w-[85%] md:w-[58%] h-[85%] bg-surface rounded-xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] flex flex-col pointer-events-none overflow-hidden"
        >
          {/* Browser chrome */}
          <div className="w-full h-10 bg-[#27272A] border-b border-white/5 flex items-center px-4 gap-2 shrink-0">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          {/* Screenshot */}
          <div className="relative flex-1 overflow-hidden bg-base">
            <Image
              src={project.image}
              alt={project.domain}
              fill
              sizes="(max-width: 768px) 85vw, 58vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="works" className="w-full px-6 pt-24 pb-4 bg-base">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[1200px] mx-auto mb-20"
      >
        <p className="font-mono text-xs text-gray-600 tracking-widest uppercase mb-4">— Selected Work</p>
        <h2 className="font-hand text-6xl text-text flex items-center gap-4">
          Projects &amp; Experience
          <span className="text-orange-400 rotate-90 inline-block">↳</span>
        </h2>
      </motion.div>

      <div className="w-full">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
