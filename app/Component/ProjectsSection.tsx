"use client";

import { motion } from "framer-motion";

import { useEffect, useRef } from "react";

function InteractiveParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let mouse = { x: null, y: null };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = 80;
      for (let i = 0; i < count; i++) particles.push(new Particle());
    };
    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // garis interaksi
      particles.forEach((p) => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.strokeStyle = "rgba(180,180,255,0.35)";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });

      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function ProjectsSection() {
  const projects = [
    {
      title: "SMK TELESANDI BEKASI",
      description:
        "Website Sekolah SMK TELEKOMUNIKASI TELESANDI BEKASI ",
      tech: ["React.js", "CSS"],
      image: "https://4.bp.blogspot.com/_FevaesYD5o0/TBdAGi4MiXI/AAAAAAAAAAU/uWeBC2VqWoY/S760/425508.jpg",
      link: "https://lutfi-dika.github.io/SMK-TELEKOMUNIKASI-TELESANDI-BEKASI/",
    },
    {
      title: "Website Cakralogy",
      description:
        "Menyediakan Platform Edukasi Digital yang Interaktif untuk Membuka Wawasan dan Mengembangkan Potensi Siswa.",
      tech: ["React.js", "CSS"],
      image: "https://i.pinimg.com/736x/84/02/62/84026275e1b97e6fc93f4fce91df0ac3.jpg",
      link: "https://lutfi-dika.github.io/cakralogy/",
    },
    {
      title: "Website WEBKRAF",
      description:
        "Menghadirkan Solusi Web yang Kreatif, Praktis, dan Berdampak Positif untuk Brand Anda",
      tech: ["React", "CSS"],
      image: "https://i.pinimg.com/1200x/59/8e/c4/598ec42e15c85716c6954c26840d4f4b.jpg",
      link: "https://lutfi-dika.github.io/Website-Kreatif/",
    },
  ];

  return (
    <section id="projects" className="w-full py-24 text-white relative">
      <InteractiveParticles />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/40 to-gray-950 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-14 tracking-tight"
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-gray-900/60 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="overflow-hidden h-64 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              </div>

              <div className="p-7">
                <h3 className="text-3xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-base leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-gray-800/60 rounded-full text-xs text-gray-300 border border-gray-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a 
                target="blank"
                  href={project.link}
                  className="inline-block w-full text-center py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all duration-300 font-medium"
                >
                  View Project
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
