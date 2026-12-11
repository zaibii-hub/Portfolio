// src/pages/Signup.jsx
import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  // State for the live mouse gradient
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const signupRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!signupRef.current) return;
    const rect = signupRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Account created for: ${form.email}`);
    navigate("/");
  };

  return (
    <div
      ref={signupRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#030712] flex items-center justify-center px-4 py-24 overflow-hidden"
    >
      {/* CSS Animation for the slow, smooth shadow */}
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
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black via-[#0a1128] to-black pointer-events-none"></div>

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

      {/* 👇 Signup Container Wrapper (Added AOS="zoom-in") */}
      <div 
        className="relative z-10 w-full max-w-md p-[2px] rounded-3xl group"
        data-aos="zoom-in"
        data-aos-duration="800"
      >
        
        {/* THE MOVING SHADOW */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <div className="absolute top-1/2 left-1/2 w-[150%] h-[300%] bg-gradient-to-r from-transparent via-cyan-500/30 to-blue-600/30 moving-shadow-glow blur-2xl"></div>
        </div>

        {/* The actual Signup Box */}
        <div className="relative bg-[#0a0a0a]/95 border border-white/10 rounded-[22px] p-8 backdrop-blur-xl shadow-2xl z-10">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-2 tracking-tight">
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Account</span>
          </h2>
          <p className="text-gray-400 text-sm text-center mb-8">
            Join to explore my portfolio
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-300 mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transform hover:-translate-y-1 mt-4 cursor-pointer"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-8">
            Already have an account?{" "}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Log In
            </Link>
          </p>
          
          <p className="text-center text-gray-500 text-xs mt-6">
            <Link to="/" className="hover:text-blue-400 transition-colors flex items-center justify-center gap-1">
              <span>←</span> Back to Portfolio
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;