// src/components/About.jsx
import React, { useState, useRef } from "react";

const About = () => {
  // State for the live mouse gradient
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const aboutRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!aboutRef.current) return;
    const rect = aboutRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <section
      id="about"
      ref={aboutRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* 1. Base Dark Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#0a1128] to-black pointer-events-none"></div>

      {/* 2. Tech Grid Pattern (Matches Hero) */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #1e3a8a 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* 3. LIVE MOVING SPOTLIGHT (Blue/Cyan) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-transform duration-100 ease-out"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.12) 0%, rgba(37, 99, 235, 0.05) 40%, transparent 80%)`,
        }}
      ></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        
        {/* 👇 Added data-aos="fade-up" to the header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Text Content */}
          {/* 👇 Added data-aos="fade-right" to slide in from the left */}
          <div 
            className="relative pl-6 border-l-2 border-blue-500/30 space-y-6 text-gray-300 leading-relaxed text-sm md:text-base"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            {/* Glowing accent line */}
            <div className="absolute left-[-2px] top-0 w-[2px] h-16 bg-gradient-to-b from-cyan-400 to-transparent"></div>

            <p>
              I'm <span className="text-white font-semibold">Zohaib Bacha</span>,
              a MERN Stack Developer currently pursuing a{" "}
              <span className="text-cyan-300 font-semibold">
                BS in Software Engineering
              </span>
              . I love turning ideas into clean, responsive, and performant web
              applications.
            </p>
            <p>
              My journey started with frontend development and grew into
              full-stack work using{" "}
              <span className="text-blue-400 font-medium">MongoDB, Express, React &amp; Node.js</span>.
              I enjoy building real projects that solve real problems.
            </p>
            <p>
              Alongside web development, I'm now stepping into{" "}
              <span className="text-cyan-300 font-semibold">Artificial Intelligence</span>{" "}
              — starting with{" "}
              <span className="text-white">Python &amp; SQL</span>, then moving
              toward <span className="text-white">Machine Learning, Deep Learning,
              and Agentic AI</span>.
            </p>
          </div>

          {/* Right Side: Quick Facts Cards */}
          <div className="grid grid-cols-2 gap-5">
            {[
              { label: "Degree", value: "BS Software Eng." },
              { label: "Focus", value: "MERN Stack" },
              { label: "Learning", value: "AI / Python" },
              { label: "Location", value: "Pakistan" },
            ].map((item, index) => (
              <div
                key={item.label}
                // 👇 Added data-aos="zoom-in" with a staggered delay based on the index
                data-aos="zoom-in"
                data-aos-delay={index * 150 + 400} 
                className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              >
                {/* Hover Glow inside the card */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-400/0 group-hover:from-blue-500/10 group-hover:to-cyan-400/10 transition-all duration-300"></div>
                
                {/* Card Border Glow */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 rounded-2xl transition-all duration-300"></div>

                <p className="text-xs uppercase tracking-widest text-blue-400 mb-2 font-semibold group-hover:text-cyan-300 transition-colors">
                  {item.label}
                </p>
                <p className="text-white font-bold text-lg">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;