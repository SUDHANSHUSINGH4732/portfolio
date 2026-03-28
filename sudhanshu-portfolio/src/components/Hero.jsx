import React from 'react';
import Typewriter from 'typewriter-effect';
import SocialLinks from './common/SocialLinks';
import AnimatedLaptop from './common/AnimatedLaptop';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="hero" className="relative flex flex-col items-center justify-center min-h-screen text-center bg-[#0a0a0f] pt-20 overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-[#6c63ff] rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-96 h-96 bg-[#00d4ff] rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
                <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-[#FF6B9D] rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-4000"></div>
            </div>

            {/* Animated Laptop */}
            <AnimatedLaptop />

            {/* Content */}
            <div className="relative z-10 px-4">
                {/* Gradient Text Name */}
                <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-[#6c63ff] via-[#00d4ff] to-[#6c63ff] bg-clip-text text-transparent">
                    SUDHANSHU SINGH
                </h1>

                {/* Typewriter Subtitle */}
                <div className="mt-6 text-3xl md:text-4xl h-16 text-[#00d4ff] font-semibold">
                    <Typewriter
                        options={{
                            strings: [
                                'Python Developer',
                                'Fintech Microservices Engineer',
                                'ML Integration Specialist'
                            ],
                            autoStart: true,
                            loop: true,
                            deleteSpeed: 50,
                        }}
                    />
                </div>

                {/* Bio */}
                <p className="mt-8 text-[#e0e0e0] max-w-2xl mx-auto text-lg leading-relaxed">
                    Python Developer with 2 years of experience building production-grade microservices for the fintech domain. Delivered 5+ platforms — OCR-based KYC, eSign, IPO management, and REKYC — processing thousands of transactions monthly.
                </p>

                {/* CTA Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        className="px-8 py-3 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-[#6c63ff]/60 transition-all cursor-pointer transform hover:scale-110 active:scale-95"
                    >
                        🚀 View Projects
                    </Link>
                    <a
                        href="mailto:sudhanshusingh993614@gmail.com"
                        className="px-8 py-3 border-2 border-[#00d4ff] text-[#00d4ff] font-semibold rounded-lg hover:bg-gradient-to-r hover:from-[#00d4ff] hover:to-[#6c63ff] hover:text-[#0a0a0f] hover:border-transparent transition-all cursor-pointer transform hover:scale-110 active:scale-95"
                    >
                        💌 Contact Me
                    </a>
                    <a
                        href="/Sudhanshu_Singh_Resume.pdf"
                        download="Sudhanshu_Singh_Resume.pdf"
                        className="px-8 py-3 border-2 border-[#6c63ff] text-[#6c63ff] font-semibold rounded-lg hover:bg-gradient-to-r hover:from-[#6c63ff] hover:to-[#00d4ff] hover:text-white hover:border-transparent transition-all cursor-pointer transform hover:scale-110 active:scale-95"
                    >
                        📥 Download Resume
                    </a>
                </div>

                {/* Social Links */}
                <div className="mt-12">
                    <SocialLinks />
                </div>

                {/* Scroll Indicator */}
                <div className="mt-16 animate-bounce">
                    <svg className="w-6 h-6 mx-auto text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default Hero;