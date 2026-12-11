import React, { useState, useRef } from "react";
import ProfileImg from "../assets/profile.JPG"; 

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#030712] flex items-center justify-center px-6 pt-24 pb-12 overflow-hidden"
    >
      {/* 1. Deep Base Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#030712] via-[#0a1128] to-[#030712] pointer-events-none"></div>

      {/* 2. Tech Grid Pattern (Adds a premium developer feel) */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #1e3a8a 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* 3. LIVE MOVING SPOTLIGHT */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-transform duration-100 ease-out"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.15) 0%, rgba(37, 99, 235, 0.05) 40%, transparent 80%)`,
        }}
      ></div>

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Section */}
        {/* 👇 Added AOS to slide text in from the left */}
        <div 
          className="text-center md:text-left order-2 md:order-1"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <p 
            className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 font-medium tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
            data-aos="fade-down"
            data-aos-delay="200"
          >
            Hello, I'm
          </p>
          
          <h1 
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Zohaib <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Bacha</span>
          </h1>
          
          <h2 
            className="mt-4 text-xl md:text-2xl text-gray-300 font-semibold"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            MERN Stack Developer
          </h2>
          
          <p 
            className="mt-6 text-gray-400 max-w-md mx-auto md:mx-0 text-sm md:text-base leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            BS Software Engineering student passionate about building modern web
            apps — and exploring the world of AI with Python, Machine Learning
            &amp; Agentic AI.
          </p>

          <div 
            className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transform hover:-translate-y-1"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Picture Section */}
        {/* 👇 Added AOS to zoom the image in from the right */}
        <div 
          className="order-1 md:order-2 flex justify-center"
          data-aos="fade-left"
          data-aos-delay="300"
          data-aos-duration="1000"
        >
          <div className="relative group">
            {/* Intense colored glow behind image */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600 via-cyan-400 to-blue-600 blur-3xl opacity-40 group-hover:opacity-70 transition duration-700"></div>
            
            {/* Image Frame */}
            <div className="relative z-10 w-48 h-64 md:w-64 md:h-80 rounded-3xl border border-blue-400/30 shadow-2xl bg-gradient-to-b from-white/10 to-black/50 backdrop-blur-sm p-2 overflow-hidden flex items-center justify-center">
              
              {/* Optional: Inner border for extra detail */}
              <div className="absolute inset-0 border border-white/10 rounded-3xl m-2 pointer-events-none z-20"></div>

              <img
                src={ProfileImg} 
                alt="Zohaib Bacha"
                className="w-full h-full object-cover object-top rounded-2xl mix-blend-lighten opacity-90 group-hover:opacity-100 transition duration-500" 
              />
              
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;