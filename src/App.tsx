import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SkillsEducation } from './components/SkillsEducation';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <ProjectShowcase />
        <SkillsEducation />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
