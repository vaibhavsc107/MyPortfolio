import React from 'react';

const skillCategories = [
  {
    title: "Languages & Core",
    skills: ["Java", "JavaScript (ES6+)", "TypeScript", "SQL", "Python"]
  },
  {
    title: "Backend & Enterprise",
    skills: ["Spring Boot", "Spring Data JPA / Hibernate", "Node.js", "Express.js", "RESTful APIs", "JWT Security"]
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Redux"]
  },
  {
    title: "Databases & Tools",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Git & GitHub", "Docker", "Postman"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 border-t border-slate-800/80">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Technical Skills</h2>
        <p className="text-slate-400">Tools and technologies I use to architect software solutions.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">{category.title}</h3>
            <ul className="space-y-2">
              {category.skills.map((skill, skillIndex) => (
                <li key={skillIndex} className="text-slate-300 text-sm flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}