import React from 'react';

const projectsData = [
  {
    title: "Enterprise Inventory & Supply Chain Hub",
    category: "Java Enterprise",
    description: "Robust backend inventory system featuring Role-Based Access Control (RBAC), Spring Security (JWT), MySQL integration, global exception handling, and full containerization via Docker.",
    tags: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "Docker"],
    github: "https://github.com",
    live: "https://github.com"
  },
  {
    title: "Full-Stack Attendance Tracking System",
    category: "MERN Stack",
    description: "End-to-end attendance management platform with time-gated data entry restrictions, robust server-side validation, and automated dynamic PDF report generation.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://github.com"
  },
  {
    title: "Cricket Second-Innings Win Probability Predictor",
    category: "React & Frontend",
    description: "Interactive data visualization dashboard that simulates match conditions and calculates live win probabilities utilizing regression machine learning backends.",
    tags: ["React.js", "Tailwind CSS", "Python", "Streamlit Integration"],
    github: "https://github.com",
    live: "https://github.com"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 border-t border-slate-800/80">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Featured Projects</h2>
        <p className="text-slate-400">Showcasing enterprise Java systems, full-stack MERN apps, and React frontends.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all">
            <div>
              <span className="inline-block px-2.5 py-1 mb-3 text-xs font-semibold text-cyan-400 bg-cyan-950/60 rounded-md border border-cyan-900">
                {project.category}
              </span>
              <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{project.description}</p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="px-2 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center space-x-4 text-sm font-medium">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                  GitHub &rarr;
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white hover:underline">
                  Live Demo &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}