import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollytellingSection } from './components/ScrollytellingSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FooterSection } from './components/FooterSection';

function App() {
  return (
    <div className="relative w-full bg-black text-white selection:bg-neutral-200 selection:text-black">
      <Navbar />
      <HeroSection />
      <ScrollytellingSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <FooterSection />
    </div>
  );
}

export default App;
