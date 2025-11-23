"use client";

import { motion } from "framer-motion";
import { FaGithub, FaInstagram } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full min-h-screen px-6 md:px-16 py-24  flex flex-col items-center justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-white mb-16 text-center"
      >
        Get in <span className="text-indigo-400">Touch</span>
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-12 w-full max-w-5xl">

        {/* Form */}
        <motion.form
          action="https://formspree.io/f/mdkyogea"
          method="POST"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 flex flex-col gap-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="bg-[#111] border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="bg-[#111] border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            className="bg-[#111] border border-white/20 rounded-xl p-4 text-white placeholder-white/50 h-40 resize-none focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-20 animate-pulse"></span>
            Send Message
          </button>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 flex flex-col gap-6"
        >
          <h3 className="text-2xl font-semibold text-white">Follow Me</h3>
          <p className="text-white/70">Stay connected on social media</p>

          <div className="flex gap-6 mt-4">
            <a
              href="https://github.com/lutfi-dika"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 text-white/80 hover:text-indigo-400 transition"
            >
              <FaGithub size={28} />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="https://instagram.com/303.andika"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 text-white/80 hover:text-indigo-400 transition"
            >
              <FaInstagram size={28} />
              <span className="text-sm">Instagram</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
