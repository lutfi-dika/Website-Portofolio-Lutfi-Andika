"use client";

import React, { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

/* ===========================
       3D BACKGROUND WAVE
=========================== */
function Wave() {
  const mesh = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const positions = mesh.current.geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);

      const wave =
        Math.sin(x * 0.7 + t * 2) * 0.2 +
        Math.cos(y * 0.7 + t * 2) * 0.2;

      positions.setZ(i, wave);
    }

    positions.needsUpdate = true;
  });

  return (
    <mesh ref={mesh} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[16, 16, 80, 80]} />
      <meshStandardMaterial color="#5b5bff" wireframe opacity={0.28} transparent />
    </mesh>
  );
}

/* ===========================
       FULL SECTION
=========================== */
export default function AboutSection() {
  // LABEL TYPEWRITER
  const [topLabel, setTopLabel] = useState("");
  const aboutText = "💡 About Me 💡";

  useEffect(() => {
    let index = 0;
    function type() {
      if (index < aboutText.length) {
        setTopLabel((prev) => prev + aboutText[index]);
        index++;
        setTimeout(type, 150);
      }
    }
    type();
  }, []);

  // ROTATING ROLES
  const roles = ["Front End Developer", "UI/UX Designer", "Poster Digital"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const r = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(r);
  }, []);

  return (
    <section
      id="about"
      className="relative w-full min-h-screen overflow-hidden px-6 md:px-16 flex items-center justify-center"
    >
      {/* ==================== 3D BACKGROUND ==================== */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 3, 6], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 4, 4]} />
          <Wave />
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* ==================== CONTENT ==================== */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-14 md:gap-0 z-10">
        
        {/* LEFT: TEXT */}
        <div className="flex-1 max-w-xl text-justify md:text-left">
          <div className="bg-gray-900/40 px-4 py-2 inline-block rounded-full border border-gray-700 text-gray-300 tracking-widest text-sm mb-5">
            {topLabel}
            {topLabel.length <aboutText.length && <span className="animate-blink">|</span>}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            I'm <span className="text-blue-300">Lutfi Andika</span>
          </h1>

          <h2 className="text-2xl md:text-4xl text-gray-300 font-semibold border-r-2 border-gray-500 pr-3 mt-2">
            {roles[currentRole]}
          </h2>

          <p className="text-gray-300 mt-5 text-lg leading-relaxed ">
            Halo, saya Lutfi Andika, lulusan SMK Telekomunikasi Telesandi Bekasi.
            Saya memiliki ketertarikan besar pada teknologi, terutama dunia
            front-end, UI/UX, dan desain digital. Saya selalu berusaha
            mengembangkan kemampuan dan mencari pengalaman baru di dunia kreatif.
          </p>
        </div>

        {/* RIGHT: 3D CUBE */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="w-40 h-40 perspective-800">
            <div className="cube w-40 h-40 absolute transform-style-preserve-3d animate-spin-cube">
              <div className="cube-face front border border-white"></div>
              <div className="cube-face back border border-white"></div>
              <div className="cube-face right border border-white"></div>
              <div className="cube-face left border border-white"></div>
              <div className="cube-face top border border-white"></div>
              <div className="cube-face bottom border border-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== STYLES ==================== */}
      <style jsx>{`
        .perspective-800 {
          perspective: 800px;
        }
        .cube {
          width: 160px;
          height: 160px;
          position: relative;
          transform-style: preserve-3d;
        }
        .cube-face {
          width: 160px;
          height: 160px;
          position: absolute;
          opacity: 0.8;
        }
        .front { transform: rotateY(0deg) translateZ(80px); }
        .back { transform: rotateY(180deg) translateZ(80px); }
        .right { transform: rotateY(90deg) translateZ(80px); }
        .left { transform: rotateY(-90deg) translateZ(80px); }
        .top { transform: rotateX(90deg) translateZ(80px); }
        .bottom { transform: rotateX(-90deg) translateZ(80px); }

        .animate-spin-cube {
          animation: spinCube 8s linear infinite;
        }
        @keyframes spinCube {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }

        .animate-blink {
          display: inline-block;
          margin-left: 3px;
          width: 2px;
          background: white;
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
