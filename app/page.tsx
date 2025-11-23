import HeroSection from './Component/HeroSection';
import RunningText from './Component/RunningText';
import AboutSection from './Component/AboutSection';
import RunningSkills from './Component/RunningSkills';
import ProjectsSection from './Component/ProjectsSection';
import ServicesSection  from './Component/ServicesSection';
import Experience from './Component/Experience';
import ContactSection from './Component/ContactSection';
import "./globals.css"

export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Running Text / Marquee */}
      <RunningText
        text="Selamat datang di portofolio Lutfi Andika. Menyajikan pengalaman digital yang bersih, responsif, dan modern."
        speed={80}
        direction="left"
      />

      <RunningText
        text="Selamat datang di portofolio Lutfi Andika. Menyajikan pengalaman digital yang bersih, responsif, dan modern."
        speed={100}
        direction="right"
        className="mt-2"
      />

      {/* About Section */}
      <AboutSection />

      {/* Running */}
      <RunningSkills />

      {/* Projects */}
      <ProjectsSection />
      {/* Karier */}
      <Experience />

      {/* Servicesection */}
      <ServicesSection />

      {/* contact */}
      <ContactSection />


    </main>
  );
}
