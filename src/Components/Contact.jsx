// src/components/Contact.jsx
import React, { useState, useRef } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const contactRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!contactRef.current) return;
    const rect = contactRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${form.name}! Your message has been received.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={contactRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* 👇 CSS Animation */}
      <style>
        {`
          @keyframes spinSlowly {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
          }
          .moving-shadow-glow {
            animation: spinSlowly 8s linear infinite;
          }
        `}
      </style>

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

      <div className="relative z-10 max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
        </div>

        {/* 👇 Form Container Wrapper */}
        <div className="relative p-[2px] rounded-3xl group">
          
          {/* 
            👇 THE MOVING SHADOW (Toned Down)
            - Lower opacity (via-cyan-500/30 to-blue-600/30)
            - Increased blur (blur-2xl)
            - Removed the harsh shadow glow
          */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute top-1/2 left-1/2 w-[150%] h-[300%] bg-gradient-to-r from-transparent via-cyan-500/30 to-blue-600/30 moving-shadow-glow blur-2xl"></div>
          </div>

          {/* The actual form box */}
          <form
            onSubmit={handleSubmit}
            className="relative bg-[#0a0a0a] border border-white/10 rounded-[22px] p-6 md:p-10 space-y-6 z-10"
          >
            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm md:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm md:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 resize-none text-sm md:text-base"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transform hover:-translate-y-1 cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
        
      </div>
    </section>
  );
};

export default Contact;