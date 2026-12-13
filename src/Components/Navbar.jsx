// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const sections = navLinks.map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => sections.forEach((s) => s && observer.unobserve(s));
  }, [location.pathname]);

  // 👇 Smooth Scroll Handler for the "Hire Me" button
  const handleHireMeClick = (e) => {
    e.preventDefault();
    setMenuOpen(false); // Close mobile menu if open

    // If we are on the Login or Signup page, navigate to home first, then scroll
    if (location.pathname !== "/") {
      navigate("/#contact");
    } else {
      // If we are already on the home page, just scroll smoothly
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || location.pathname !== "/"
          ? "bg-[#030712]/90 backdrop-blur-lg border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-end leading-none select-none z-50">
          <span className="text-4xl font-extrabold text-blue-500">P</span>
          <span className="text-2xl font-bold text-white tracking-tight">ortfolio</span>
        </Link>

        {/* Desktop Links */}
        {location.pathname === "/" && (
          <ul className="hidden md:flex items-center gap-8 mx-auto absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`relative text-sm font-medium transition ${
                      isActive ? "text-cyan-400" : "text-gray-300 hover:text-cyan-400"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4 z-50">
          <Link
            to="/login"
            className="px-5 py-2 text-sm font-semibold text-cyan-300 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all duration-300"
          >
            Login
          </Link>
          {/* 👇 Updated Hire Me Button */}
          <Link
            to="/#contact"
            onClick={handleHireMeClick}
            className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] transform hover:-translate-y-0.5 cursor-pointer"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl focus:outline-none z-50 cursor-pointer hover:text-cyan-400 transition-colors"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      <div
        className={`md:hidden absolute top-full left-0 w-full transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[500px] opacity-100 visible" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="bg-[#030712]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl px-6 py-6 m-4 rounded-3xl">
          <ul className="space-y-2">
            {location.pathname === "/" &&
              navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 font-medium transition-all duration-300 border border-transparent hover:border-white/10"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center px-4 py-3 text-sm font-semibold text-cyan-300 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/10 transition-all duration-300"
              >
                Login
              </Link>
              {/* 👇 Updated Mobile Hire Me Button */}
              <Link
                to="/#contact"
                onClick={handleHireMeClick}
                className="w-full text-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all duration-300 cursor-pointer"
              >
                Hire Me
              </Link>
            </div>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;