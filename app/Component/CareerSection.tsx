"use client";
import { motion } from "framer-motion";

interface CareerCardProps {
  year: string;
  title: string;
  company: string;
  description: string;
}

const CareerCard = ({ year, title, company, description }: CareerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-[#1c1c1c] via-[#222222] to-[#0f0f0f] p-6 rounded-2xl shadow-lg border border-white/10 hover:shadow-2xl transition-all duration-300"
    >
      <span className="text-indigo-400 font-semibold">{year}</span>
      <h3 className="text-white text-xl font-bold mt-2">{title}</h3>
      <p className="text-white/70 italic mb-2">{company}</p>
      <p className="text-white/60 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default function CareerSection() {
  const careerData = [
    {
      year: "2024",
      title: "Front-End Developer Intern",
      company: "Tech Solutions Inc.",
      description: "Mengembangkan UI modern untuk aplikasi web internal perusahaan."
    },
    {
      year: "2023",
      title: "UI/UX Designer",
      company: "Creative Studio",
      description: "Mendesain landing page dan prototipe aplikasi untuk klien lokal."
    },
    {
      year: "2022",
      title: "Freelance Poster & Digital Designer",
      company: "Self-Project",
      description: "Membuat poster, materi promosi, dan branding visual untuk berbagai event."
    }
  ];

  return (
    <section className="relative w-full min-h-screen px-6 py-24 bg-gradient-to-b from-black via-[#111] to-black flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-bold text-white mb-12 text-center"
      >
        My <span className="text-indigo-400">Career</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {careerData.map((c, i) => (
          <CareerCard key={i} {...c} />
        ))}
      </div>
    </section>
  );
}
