// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const socials = [
    { name: "GitHub", href: "#", icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
    { name: "LinkedIn", href: "#", icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
    { name: "Twitter", href: "#", icon: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" },
  ];

  const quickLinks = [
    { name: "Home", to: "/", type: "link" },
    { name: "About", to: "#about", type: "anchor" },
    { name: "Projects", to: "#projects", type: "anchor" },
    { name: "Contact", to: "#contact", type: "anchor" },
  ];

  const footerSkills = [
    "React.js",
    "Node.js",
    "MongoDB",
    "Tailwind CSS",
    "Python",
  ];

  return (
    <footer className="relative bg-[#030712] pt-16 pb-8 px-6 overflow-hidden mt-auto">
      {/* Background Grid & Glow */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #1e3a8a 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.5)]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16 w-full">
          
          {/* 👇 1. Brand Section (Added AOS) */}
          <div 
            className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-[30%]"
            data-aos="fade-up"
            data-aos-delay="0"
          >
            <Link to="/" className="flex items-end leading-none select-none mb-4 group">
              <span className="text-4xl font-extrabold text-blue-500 group-hover:text-cyan-400 transition-colors">P</span>
              <span className="text-2xl font-bold text-white tracking-tight">ortfolio</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Building modern, responsive, and high-performance web applications with the MERN stack.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all duration-300"
                  aria-label={social.name}
                >
                  <svg className="w-5 h-5 fill-gray-400 group-hover:fill-cyan-300 transition-colors" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* 👇 Grouping Quick Links and Skills together in the middle (Added AOS) */}
          <div 
            className="flex w-full md:w-[45%] justify-center gap-12 md:gap-24"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            
            {/* 2. Quick Links */}
            <div className="flex flex-col items-center md:items-start w-auto">
              <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Quick Links</h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    {link.type === "link" ? (
                      <Link to={link.to} className="text-gray-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span>
                        {link.name}
                      </Link>
                    ) : (
                      <a href={link.to} className="text-gray-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span>
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Skills */}
            <div className="flex flex-col items-center md:items-start w-auto">
              <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Skills</h4>
              <ul className="space-y-4">
                {footerSkills.map((skill) => (
                  <li key={skill}>
                    <a href="#skills" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/50"></span>
                      {skill}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* 👇 4. Let's Connect (Added AOS) */}
          <div 
            className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-[25%]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Let's Connect</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Have a project in mind or just want to say hi? Feel free to reach out!
            </p>
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] transform hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
          </div>

        </div>

        {/* 👇 Bottom Bar (Added AOS) */}
        <div 
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="text-gray-300 font-semibold">Zohaib Bacha</span>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span>Built with</span>
            <span className="text-cyan-400">React</span>
            <span>&</span>
            <span className="text-cyan-400">Tailwind CSS</span>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            Back to Top <span className="text-lg leading-none">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;