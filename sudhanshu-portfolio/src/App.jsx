import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ProjectPractice from './components/ProjectPractice';
import Credentials from './components/Credentials';
import Footer from './components/Footer';
import AmbientBackground from './components/common/AmbientBackground';
import { MotionProvider } from './components/common/MotionEffects';
import InteractionEffects from './components/common/InteractionEffects';

export default function App() {
  return (
    <MotionProvider>
      <AmbientBackground />
      <InteractionEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <ProjectPractice />
        <Credentials />
      </main>
      <Footer />
    </MotionProvider>
  );
}
