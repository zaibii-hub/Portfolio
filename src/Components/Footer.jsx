import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-blue-500/20 py-8 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-blue-400 font-semibold">Zohaib Bacha</span>. All
          rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-5 text-sm">
          <Link to="/" className="text-gray-400 hover:text-blue-400 transition">Home</Link>
          <a href="#about" className="text-gray-400 hover:text-blue-400 transition">About</a>
          <a href="#skills" className="text-gray-400 hover:text-blue-400 transition">Skills</a>
          <a href="#contact" className="text-gray-400 hover:text-blue-400 transition">Contact</a>
        </div>

        <div className="flex gap-4">
          {["GitHub", "LinkedIn", "Twitter"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-gray-400 hover:text-blue-400 transition text-sm"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;