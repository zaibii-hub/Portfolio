// src/components/Skills.jsx
import React, { useState, useRef } from "react";

const skills = {
  Frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB", "Mongoose", "MySQL", "SQL (learning)"],
  "AI / Learning": ["Python", "Pandas", "NumPy", "ML & DL (in progress)"],
  Tools: ["Git & GitHub", "VS Code", "Postman", "Vite", "npm"],
  Productivity: ["MS Office", "Word", "Excel", "PowerPoint", "MS Teams"],
};

const Skills = () => {
  // State for the live mouse gradient
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const skillsRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!skillsRef.current) return;
    const rect = skillsRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <section
      id="skills"
      ref={skillsRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* 1. Base Dark Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#0a1128] to-black pointer-events-none"></div>

      {/* 2. Tech Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #1e3a8a 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* 3. LIVE MOVING SPOTLIGHT */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-transform duration-100 ease-out"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.12) 0%, rgba(37, 99, 235, 0.05) 40%, transparent 80%)`,
        }}
      ></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* 👇 Added AOS to the section header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], index) => (
            <div
              key={category}
              // 👇 Added AOS="zoom-in" with a staggered delay based on the index
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              {/* Inner Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-400/0 group-hover:from-blue-500/10 group-hover:to-cyan-400/10 transition-all duration-300"></div>
              
              {/* Card Border Glow */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 rounded-2xl transition-all duration-300"></div>

              <div className="relative z-10">
                <h3 className="text-cyan-300 font-bold text-xl mb-5 flex items-center gap-2">
                  {/* Little accent dot next to title */}
                  <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                  {category}
                </h3>
                
                <div className="flex flex-wrap gap-2.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      // 👇 Skill tags that light up on hover
                      className="px-3.5 py-1.5 text-xs md:text-sm font-medium rounded-lg bg-blue-500/10 text-blue-200 border border-blue-500/20 hover:bg-cyan-500/20 hover:text-cyan-100 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;