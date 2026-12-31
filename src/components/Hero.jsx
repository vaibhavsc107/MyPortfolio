import React from 'react';

export default function Hero() {
  return (
    <section id="about" className="py-20 md:py-32 flex flex-col md:flex-row items-center justify-between gap-12">
      
      {/* Left Column: Text Content */}
      <div className="flex-1 flex flex-col items-start justify-center order-2 md:order-1">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800 rounded-full">
          Welcome to my portfolio
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Vaibhav S. Chavan</span>
        </h1>
        <p className="text-xl sm:text-2xl font-medium text-slate-300 mb-6">
          Java Full-Stack Developer | Spring Boot & React
        </p>
        <p className="text-slate-400 max-w-2xl text-base sm:text-lg mb-8 leading-relaxed">
          Information Science & Engineering graduate building full-stack applications with Java, Spring Boot and React. Experienced in REST APIs, Spring Security with JWT, role-based access control, Redis caching and payment gateway integration. Looking to bring end-to-end ownership to a Java Full-Stack role.
        </p>
        <div className="flex flex-wrap gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors shadow-lg shadow-cyan-500/20"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="px-6 py-3 font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Right Column: Profile Photo */}
      <div className="flex-shrink-0 order-1 md:order-2 flex justify-center items-center mb-12 md:mb-0">
        <div className="relative group">
          {/* Optional Animated Glow Ring (behind the photo) */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full blur-sm group-hover:blur-md opacity-70 transition-all"></div>
          
          {/* The actual photo */}
          <img 
            src="/Vaibhav.png" // <--- REPLACE THIS with your actual filename located in the /public folder
            alt="Vaibhav S. Chavan" 
            className="relative rounded-full w-72 h-72 sm:w-80 sm:h-80 object-cover object-center border-4 border-slate-950 shadow-2xl shadow-slate-950/50 transition-transform group-hover:scale-[1.02]"
          />
        </div>
      </div>
      
    </section>
  );
}