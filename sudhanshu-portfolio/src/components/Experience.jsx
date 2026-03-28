import React from 'react';
import { experience as experienceData } from '../data/experience';

const Experience = () => {
    return (
        <section id="experience" className="py-20 px-4 bg-[#0a0a0f]">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">💼 Experience</h2>
                <p className="text-center text-[#a0a0a0] mb-12 text-lg">Building production-grade systems in the fintech domain</p>

                <div className="space-y-8">
                    {experienceData.map((job, index) => (
                        <div
                            key={index}
                            className="group relative backdrop-blur-md bg-gradient-to-r from-[#12121a]/70 to-[#1a1a2e]/70 border border-[#6c63ff]/30 rounded-2xl p-8 hover:border-[#00d4ff] transition-all duration-300 hover:shadow-xl hover:shadow-[#6c63ff]/20 transform hover:-translate-x-2"
                            style={{
                                animation: `slideInLeft 0.6s ease-out ${index * 0.15}s backwards`
                            }}
                        >
                            {/* Timeline Indicator */}
                            <div className="absolute -left-6 top-8 w-4 h-4 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] border-4 border-[#0a0a0f] group-hover:scale-125 transition-transform"></div>

                            {/* Accent Line */}
                            <div className="absolute left-0 top-0 h-1 w-12 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] rounded-full group-hover:w-full transition-all duration-500"></div>

                            {/* Position & Company */}
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold text-[#e0e0e0] mb-1">
                                    {job.title} <span className="text-[#00d4ff]">—</span> {job.company}
                                </h3>
                                <p className="text-[#6c63ff] font-semibold text-sm">{job.date}</p>
                            </div>

                            {/* Responsibilities */}
                            <ul className="space-y-3">
                                {job.responsibilities.map((responsibility, idx) => (
                                    <li key={idx} className="flex items-start text-[#d0d0d0]">
                                        <span className="inline-block w-2 h-2 bg-[#00d4ff] rounded-full mr-4 mt-2 flex-shrink-0"></span>
                                        <span className="leading-relaxed">{responsibility}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;