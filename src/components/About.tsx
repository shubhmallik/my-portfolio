import { Code2, Database, Layout, Server } from "lucide-react";

const skills = [
  {
    category: "Backend",
    icon: <Server className="w-5 h-5 text-accent" />,
    technologies: ["Node.js", "Express", "NestJS", "Python", "Java", "C++"]
  },
  {
    category: "Database",
    icon: <Database className="w-5 h-5 text-accent" />,
    technologies: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM"]
  },
  {
    category: "Frontend",
    icon: <Layout className="w-5 h-5 text-accent" />,
    technologies: ["React.js", "Next.js", "Tailwind CSS"]
  },
  {
    category: "DevOps & Tools",
    icon: <Code2 className="w-5 h-5 text-accent" />,
    technologies: ["Docker", "AWS", "Git", "GitHub Actions", "REST/WebSocket"]
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-base">
      <div className="max-w-4xl w-full mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 flex items-center text-text">
          <span className="text-accent mr-3">/</span> About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 text-text/80 leading-relaxed">
            <p>
              I have a strong foundation in computer science, currently pursuing my <strong>Master of Computer Applications (MCA)</strong> at IIT Patna & IIIT Ranchi alongside my professional commitments.
            </p>
            <p>
              Previously, I co-founded <strong>Syskool.com</strong>, an EdTech platform where I managed full-cycle product development, scaling our user base to over 4.5M followers across social channels.
            </p>
            <p>
              I thrive on building secure REST APIs, real-time systems, and working with modern tools like RAG and LangChain for AI-driven applications.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-surface border border-surface/50 p-5 rounded-xl">
                <div className="flex items-center space-x-3 mb-4">
                  {skillGroup.icon}
                  <h3 className="font-medium text-text">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="text-xs font-medium bg-surface text-text/90 px-2 py-1 border border-surface/80 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
