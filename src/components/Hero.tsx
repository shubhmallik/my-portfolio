import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-base">
      <div className="max-w-4xl w-full px-6 flex flex-col items-start">
        <div className="inline-flex items-center space-x-2 bg-surface/50 border border-surface rounded-full px-4 py-1.5 mb-6">
          <Terminal className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-text">Full Stack & Backend Developer</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-text">
          Hi, I&apos;m <span className="text-accent">Kumar Shubham</span>.
          <br className="hidden md:block" />
          I build <span className="text-text/40">scalable systems</span>.
        </h1>
        <p className="text-lg md:text-xl text-text/70 max-w-2xl mb-10 leading-relaxed">
          I&apos;m a software engineer based in Patna, India, specializing in high-performance backend infrastructure, real-time architectures, and modern web applications.
        </p>
        <div className="flex items-center space-x-4">
          <Link 
            href="#projects" 
            className="bg-accent hover:bg-accent-hover text-base font-semibold px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
          >
            <span>View Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            href="#contact" 
            className="bg-surface hover:bg-surface/80 text-text border border-surface font-medium px-6 py-3 rounded-lg transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
