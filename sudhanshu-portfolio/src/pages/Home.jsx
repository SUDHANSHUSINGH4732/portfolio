import React from 'react';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GradientDivider from '../components/common/GradientDivider';

const Home = () => {
    return (
        <div className="bg-[#0a0a0f] text-[#e0e0e0]">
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

export default Home;