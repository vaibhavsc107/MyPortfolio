import React from 'react';

export default function Footer() {
  return (
    <footer id="contact" className="py-12 border-t border-slate-800/80 mt-16 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white mb-2">Let's Connect</h2>
        <p className="text-slate-400 text-sm mb-4">I am currently looking for new opportunities in Software Engineering and Full-Stack Development.</p>
        
        {/* Display your actual email text */}
        <p className="text-cyan-400 font-medium mb-6">
          Email: <span className="text-slate-200">vaibhavsc107@gmail.com</span>
        </p>

        <div className="flex justify-center space-x-6 mb-8 text-sm font-medium">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">GitHub</a>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Vaibhav S. Chavan. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}