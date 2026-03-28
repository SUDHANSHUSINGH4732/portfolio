import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import GradientDivider from './components/common/GradientDivider';
import ParticleBackground from './components/common/ParticleBackground';

const App = () => {
  return (
    <div className="bg-[#0a0a0f] text-[#e0e0e0] overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <GradientDivider />
      <Experience />
      <GradientDivider />
      <Projects />
      <GradientDivider />
      <Skills />
      <GradientDivider />
      <Footer />
    </div>
  );
};

export default App;