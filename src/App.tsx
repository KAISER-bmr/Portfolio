import { Masthead } from './components/Masthead';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Masthead />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <ExperienceTimeline />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
