import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

function Footer() {

  return (
    <footer className="sticky bottom-0 w-full backdrop-blur-3xl bg-white/8 shadow-xl mt-8 py-3 px-5 text-[#e5eef7]">

      <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-[#2a7de1] to-transparent opacity-70" />

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-3 items-center text-center md:text-left text-[11px]">

        <div className="flex flex-col items-center md:items-start gap-0.5">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="DermaX AI" className="w-6 h-6 drop-shadow-lg" />
            <span className="text-sm font-semibold text-[#2a7de1]">
              DermaX-AI
            </span>
          </div>

          <p className="text-[9px] text-[#8fa3b8]">
            Early skin detection powered by AI
          </p>
        </div>

        <div className="flex flex-col gap-0.5">
          <h3 className="text-white font-medium text-[11px]">Quick Links</h3>

          <div className="flex gap-3 flex-wrap justify-center md:justify-start text-[11px]">
            <Link to="/get-started" className="hover:text-[#2a7de1] transition-colors duration-300">
              Get Started
            </Link>
            <Link to="/services" className="hover:text-[#2a7de1] transition-colors duration-300">
              Services
            </Link>
            <Link to="/about" className="hover:text-[#2a7de1] transition-colors duration-300">
              About Us
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-1">
          <h3 className="text-white font-medium text-[11px]">Follow Us</h3>

          <div className="flex gap-3 text-sm text-[#e5eef7]">

            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <Instagram className="hover:text-[#2a7de1] cursor-pointer transition-colors duration-300" />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <Facebook className="hover:text-[#2a7de1] cursor-pointer transition-colors duration-300" />
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
              <Twitter className="hover:text-[#2a7de1] cursor-pointer transition-colors duration-300" />
            </a>

          </div>
        </div>

      </div>

      <div className="text-center text-[9px] mt-2 text-[#8fa3b8]">
        © {new Date().getFullYear()} DermaX-AI. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;