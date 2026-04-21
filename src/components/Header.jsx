import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-3xl bg-white/10 shadow-lg">

      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-[#2a7de1] to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4 border-b border-white/10">

        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="DermaX AI"
            className="w-10 h-10 object-contain drop-shadow-2xl"
          />
          <span className="text-xl font-semibold text-[#2a7de1] tracking-wide">
            DermaX-AI
          </span>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="text-[#e5eef7] hover:text-[#2a7de1] transition-colors duration-300">
            Home
          </Link>
          <Link to="/get-started" className="text-[#e5eef7] hover:text-[#2a7de1] transition-colors duration-300">
            Get Started
          </Link>
          <Link to="/services" className="text-[#e5eef7] hover:text-[#2a7de1] transition-colors duration-300">
            Services
          </Link>
          <Link to="/about" className="text-[#e5eef7] hover:text-[#2a7de1] transition-colors duration-300">
            About Us
          </Link>
          <Link to="/contact" className="text-[#e5eef7] hover:text-[#2a7de1] transition-colors duration-300">
            Contact Us
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Header;