import { ExternalLink, FolderGit2 } from "lucide-react";

const projects = [
  {
    title: "Fortiche.com",
    role: "Freelance Backend Developer",
    period: "Jun 2024 – Nov 2024",
    description: "Architected secure REST APIs and implemented OAuth2 authentication for an influencer-business platform. Integrated Stripe payments and real-time analytics dashboards using WebSockets.",
    tech: ["Node.js", "REST API", "OAuth2", "Stripe", "WebSocket"]
  },
  {
    title: "Webrly.com",
    role: "Backend Engineer",
    period: "Jan 2024 – Apr 2024",
    description: "Built a scalable backend for a no-code site builder. Designed complex database schemas for dynamic user templates and supported real-time site previews using Socket.io.",
    tech: ["Database Design", "Socket.io", "API Optimization"]
  },
  {
    title: "OLAai.com",
    role: "AI Solutions Engineer",
    period: "Apr 2025 – Jul 2025",
    description: "Engineered an AI-powered security verification system achieving 85%+ accuracy using RAG architecture and vector search, alongside automated scraping pipelines.",
    tech: ["RAG", "Vector Search", "Prompt Engineering", "Scraping"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="max-w-4xl w-full mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 flex items-center">
          <span className="text-cyan-400 mr-3">/</span> Key Projects
        </h2>

        <div className="grid gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-900/50 transition-colors group"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <FolderGit2 className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
                  </div>
                  <p className="text-slate-400 font-medium mb-1">
                    {project.role} <span className="text-slate-600 px-2">|</span> {project.period}
                  </p>
                </div>
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
