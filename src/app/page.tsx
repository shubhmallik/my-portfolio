import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col relative">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="#home" className="text-xl font-bold tracking-tighter hover:text-cyan-400 transition-colors">
            KS<span className="text-cyan-400">.</span>
          </Link>
          <nav className="flex flex-wrap items-center space-x-3 md:space-x-6 text-sm font-medium text-slate-400">
            <Link href="#about" className="hover:text-cyan-400 transition-colors hidden sm:block">About</Link>
            <Link href="#projects" className="hover:text-cyan-400 transition-colors hidden sm:block">Projects</Link>
            <Link href="#contact" className="hover:text-cyan-400 transition-colors hidden sm:block">Contact</Link>
            <a href="/Resume_Kumar_shubham.pdf" target="_blank" rel="noopener noreferrer" className="border border-cyan-500 text-cyan-400 px-3 py-1.5 rounded-md hover:bg-cyan-500 hover:text-slate-950 transition-colors ml-2">
              Resume
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content Sections */}
      <Hero />
      <About />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="py-8 border-t border-slate-900 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center font-medium text-slate-500 justify-between">
          <p className="text-sm">© {new Date().getFullYear()} Kumar Shubham. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="https://github.com/shubhmallik" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
            </a>
            <a href="https://www.linkedin.com/in/shubhmallik/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="mailto:shubh.mallik@gmail.com" className="hover:text-cyan-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
