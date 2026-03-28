import React, { useState } from 'react';
import { skills as skillsData } from '../data/skills';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState(0);

    return (
        <section id="skills" className="py-20 px-4 bg-[#0a0a0f]">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">🛠️ Skills</h2>
                <p className="text-center text-[#a0a0a0] mb-12 text-lg">Technologies & tools I work with daily</p>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {skillsData.map((skillGroup, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveCategory(idx)}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform ${activeCategory === idx
                                    ? 'bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white shadow-lg shadow-[#6c63ff]/60 scale-105 -translate-y-1'
                                    : 'bg-[#12121a]/70 text-[#a0a0a0] border border-[#6c63ff]/40 hover:border-[#00d4ff] hover:text-[#00d4ff] hover:shadow-lg hover:shadow-[#6c63ff]/30'
                                }`}
                        >
                            {skillGroup.category}
                        </button>
                    ))}
                </div>

                {/* Skills Display */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {skillsData.map((skillGroup, groupIdx) => (
                        <div
                            key={groupIdx}
                            className={`transition-all duration-300 ${activeCategory === groupIdx ? 'opacity-100 block' : 'opacity-0 hidden'
                                }`}
                        >
                            <div className="backdrop-blur-md bg-[#12121a]/60 border border-[#6c63ff]/20 rounded-xl p-8 hover:border-[#00d4ff]/50 transition-all">
                                <h3 className="text-2xl font-bold text-[#00d4ff] mb-6">{skillGroup.category}</h3>
                                <div className="flex flex-wrap gap-3">
                                    {skillGroup.skills.map((skill, skillIdx) => (
                                        <div
                                            key={skillIdx}
                                            className="inline-block px-4 py-2 bg-gradient-to-r from-[#6c63ff]/25 to-[#00d4ff]/25 border border-[#6c63ff]/50 rounded-full text-[#e0e0e0] font-semibold text-sm hover:border-[#00d4ff] hover:from-[#6c63ff]/40 hover:to-[#00d4ff]/40 transition-all duration-200 hover:shadow-lg hover:shadow-[#6c63ff]/40 transform hover:scale-110 active:scale-95"
                                            style={{
                                                animation: `fadeInUp 0.5s ease-out ${skillIdx * 0.05}s backwards`
                                            }}
                                        >
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* All Skills Grid - Show all on wider screens */}
                <div className="mt-12 hidden md:block">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skillsData.map((skillGroup, groupIdx) => (
                            <div
                                key={groupIdx}
                                className="backdrop-blur-md bg-[#12121a]/60 border border-[#6c63ff]/20 rounded-xl p-6 hover:border-[#00d4ff]/50 transition-all"
                            >
                                <h3 className="text-lg font-bold text-[#00d4ff] mb-4">{skillGroup.category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.skills.map((skill, skillIdx) => (
                                        <div
                                            key={skillIdx}
                                            className="px-3 py-1 bg-gradient-to-r from-[#6c63ff]/20 to-[#00d4ff]/20 border border-[#6c63ff]/40 rounded-full text-[#e0e0e0] font-medium text-xs hover:border-[#00d4ff] hover:from-[#6c63ff]/30 hover:to-[#00d4ff]/30 transition-all duration-200"
                                        >
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;