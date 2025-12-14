import React, { useState, useEffect } from "react";
import { Heart, Menu, X } from "lucide-react";

const NavBar = () => {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrollY > 50
          ? "bg-slate-900/95 backdrop-blur-md shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center">
            <Heart className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
            SilverVitality
          </span>
        </div>

        <div className="hidden md:flex space-x-8 items-center">
          <a
            href="#about"
            className="text-slate-300 hover:text-teal-400 transition-colors"
          >
            About
          </a>
          <a
            href="#services"
            className="text-slate-300 hover:text-teal-400 transition-colors"
          >
            Services
          </a>
          <a
            href="#packages"
            className="text-slate-300 hover:text-teal-400 transition-colors"
          >
            Packages
          </a>
          <a
            href="#testimonials"
            className="text-slate-300 hover:text-teal-400 transition-colors"
          >
            Stories
          </a>
          <a
            href="#contact"
            className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-2 rounded-full hover:shadow-lg hover:shadow-teal-500/50 transition-all"
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-md">
          <div className="px-6 py-4 space-y-4">
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-teal-400"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-teal-400"
            >
              Services
            </a>
            <a
              href="#packages"
              onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-teal-400"
            >
              Packages
            </a>
            <a
              href="#testimonials"
              onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-teal-400"
            >
              Stories
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-2 rounded-full text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
