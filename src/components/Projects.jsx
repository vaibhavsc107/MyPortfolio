import React from 'react';

const projectsData = [
  {
    title: "Book-My-Ticket — Full-Stack Movie Ticket Booking Platform",
    category: "Java Enterprise",
    description: "Movie ticket booking platform with customer and admin workflows, email OTP registration, show-based seat selection with transactional integrity, Razorpay payments, QR-code tickets, and Redis session caching with Spring Security (JWT).",
    tags: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "Redis", "Razorpay", "Thymeleaf"],
    github: "https://github.com/vaibhavsc107/Book-My-Ticket-main",
    live: "https://github.com/vaibhavsc107/Book-My-Ticket-main"
  },
  {
    title: "Employee Management System",
    category: "Java Backend",
    description: "RESTful employee management system with a layered architecture, BCrypt password encryption, OTP-based account verification, role-based authorization (ADMIN/USER), input validation, and centralized exception handling.",
    tags: ["Java 21", "Spring Boot", "Spring Security", "Hibernate", "MySQL", "REST APIs"],
    github: "https://github.com/vaibhavsc107/ems",
    live: "https://github.com/vaibhavsc107/ems"

  },
  {
    title: "TaskFlow Pro — Project Management Dashboard",
    category: "React Frontend",
    description: "Responsive project management dashboard with an interactive Kanban board, task priorities, debounced search, persistent storage, client-side authentication with protected routes, and a dark-themed UI.",
    tags: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "Context API"],
    github: "https://github.com/vaibhavsc107/taskflow-pro",
    live: "https://github.com/vaibhavsc107/taskflow-pro"
  },
  {
    title: "IPL Win Probability Prediction",
    category: "Machine Learning",
    description: "Interactive dashboard that predicts a team's win probability in real time, using engineered match features and a Logistic Regression model with 81% test accuracy.",
    tags: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
    github: "https://github.com/vaibhavsc107/IPL-Win-Probability-Prediction",
    live: "https://github.com/vaibhavsc107/IPL-Win-Probability-Prediction"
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