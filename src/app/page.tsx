import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import MarqueeFooter from "@/components/MarqueeFooter";
import Header from "@/components/Header";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col relative min-h-screen">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <MarqueeFooter />
    </main>
  );
}
