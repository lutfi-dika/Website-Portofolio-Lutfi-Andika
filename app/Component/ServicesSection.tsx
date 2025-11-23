"use client";

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// 3D Cube untuk aksen
function Cube() {
  return (
    <mesh rotation={[0.4, 0.6, 0.2]}>
      <boxGeometry args={[2, 2, 2]} /> {/* Cube tetap sama proporsi */}
      <meshStandardMaterial
        metalness={0.6}
        roughness={0.2}
        color="#999999" // abu-abu
      />
    </mesh>
  );
}

// Card profesional
interface CareerCardProps {
  year: string;
  title: string;
  company: string;
  description: string;
}

const CareerCard = ({ year, title, company, description }: CareerCardProps) => {
  return (
    <Tilt
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      glareEnable={true}
      glareMaxOpacity={0.2}
      className="w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl p-12 md:p-16 bg-gradient-to-br from-[#111] via-[#1c1c1c] to-[#222] border border-white/10 shadow-2xl hover:shadow-3xl backdrop-blur-lg hover:scale-[1.05] transition-all duration-300"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl md:text-4xl font-bold text-white">{title}</h3>
          <span className="text-indigo-400 font-semibold text-lg md:text-xl">{year}</span>
        </div>
        <p className="text-white/70 italic mb-5 text-lg md:text-xl">{company}</p>
        <p className="text-white/60 leading-relaxed text-lg md:text-xl">{description}</p>
      </motion.div>
    </Tilt>
  );
};

// Career Section
export default function CareerSection() {
  const careerData = [
    {
      year: "2024 - Sekarang",
      title: "OWNER",
      company: "Website Kreatif",
      description:
        "Menciptakan Solusi Web Modern yang Kreatif dan Efektif untuk Meningkatkan Bisnis Anda.",
    },
  ];

  return (
    <section className="relative w-full min-h-screen px-6 py-24 bg-gradient-to-b from-black via-[#111] to-black flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl md:text-6xl font-bold text-white mb-20 text-center"
      >
        My <span className="text-indigo-400">Career</span>
      </motion.h2>

      {/* Single Card lebih besar */}
      <div className="w-full max-w-4xl">
        {careerData.map((c, i) => (
          <CareerCard key={i} {...c} />
        ))}
      </div>

      {/* 3D Cube di kanan bawah */}
      <div className="absolute bottom-6 right-6 md:w-96 md:h-96 w-48 h-48 opacity-100">
        <Canvas camera={{ position: [2.5, 2.5, 5] }}>
          <ambientLight intensity={0.7} />
          <pointLight position={[5, 5, 5]} />
          <Cube />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        </Canvas>
      </div>
    </section>
  );
}
