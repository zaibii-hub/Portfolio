import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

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

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || location.pathname !== "/"
          ? "bg-black/90 backdrop-blur-lg border-b border-blue-500/20 shadow-lg"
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
                      isActive ? "text-blue-400" : "text-gray-300 hover:text-blue-400"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-blue-500 rounded-full"></span>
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
            className="px-5 py-2 text-sm font-semibold text-blue-300 border border-blue-500/40 rounded-lg hover:bg-blue-500/10 transition"
          >
            Login
          </Link>
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition shadow-lg shadow-blue-600/30"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl focus:outline-none z-50"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-blue-500/20 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-6 py-4 space-y-4">
          {location.pathname === "/" &&
            navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-300 hover:text-blue-400 font-medium"
                >
                  {link.name}
                </a>
              </li>
            ))}
          <li className="pt-2 flex gap-3">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center px-4 py-2 text-sm font-semibold text-blue-300 border border-blue-500/40 rounded-lg hover:bg-blue-500/10 transition"
            >
              Login
            </Link>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;