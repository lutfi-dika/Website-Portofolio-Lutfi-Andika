"use client";

import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-t from-black via-[#111] to-black py-12 px-6 md:px-16 relative text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Logo / Name */}
        <div className="text-2xl font-bold text-indigo-400">
          Lutfi Andika
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-white/80">
          <a href="#about" className="hover:text-indigo-400 transition">About</a>
          <a href="#services" className="hover:text-indigo-400 transition">Services</a>
          <a href="#career" className="hover:text-indigo-400 transition">Career</a>
          <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
        </div>

        {/* Social Media */}
        <div className="flex gap-4 text-white/80 text-xl">
          <a href="https://github.com/lutfi-dika" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition"><FaGithub /></a>
          <a href="https://instagram.com/303.andika" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition"><FaInstagram /></a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-white/50 text-sm">
        &copy; {new Date().getFullYear()} Lutfi Andika. All rights reserved.
      </div>
    </footer>
  );
}
