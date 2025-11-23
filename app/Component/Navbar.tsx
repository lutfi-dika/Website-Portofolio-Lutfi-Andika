"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 w-full bg-transparent shadow-md z-50">
      <div className=" max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="font-bold text-xl text-blue-600">
          MY Portofolio
        </a>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li><Link href="/" className="hover: text-gray-300 duration-200">Home</Link></li>
          <li><Link href="#about" className="hover:text-gray-300 duration-200">About</Link></li>
          <li><Link href="#projects" className="hover:text-gray-300 duration-200">Project</Link></li>
          <li><Link href="#services" className="hover:text-gray-300  duration-200">Services</Link></li>
          <li><Link href="/contact" className="hover:text-gray-300 duration-200">Contact</Link></li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span className="text-2xl">✖</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <ul className="md:hidden bg-white shadow-inner px-6 pb-4 flex flex-col gap-4 text-gray-700 font-medium transition-all duration-300">
          <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link href="/services" onClick={() => setOpen(false)}>Services</Link></li>
          <li><Link href="/gallery" onClick={() => setOpen(false)}>Gallery</Link></li>
          <li><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
      )}
    </nav>
  );
}
