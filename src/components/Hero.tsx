import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <div className="max-w-4xl w-full px-6 flex flex-col items-start">
        <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-slate-700 rounded-full px-4 py-1.5 mb-6">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-slate-300">Full Stack & Backend Developer</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I&apos;m <span className="text-cyan-400">Kumar Shubham</span>.
          <br className="hidden md:block" />
          I build <span className="text-slate-500">scalable systems</span>.
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          I&apos;m a software engineer based in Patna, India, specializing in high-performance backend infrastructure, real-time architectures, and modern web applications.
        </p>
        <div className="flex items-center space-x-4">
          <Link 
            href="#projects" 
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
          >
            <span>View Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            href="#contact" 
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium px-6 py-3 rounded-lg transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
