import React, { useState } from 'react';
import { projects as projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <>
            <section id="projects" className="py-20 px-4 bg-[#0a0a0f]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">🚀 Projects</h2>
                    <p className="text-center text-[#a0a0a0] mb-12 text-lg">✨ Production-grade systems deployed and serving thousands of users</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projectsData.map((project, idx) => (
                            <div
                                key={project.title}
                                className="group relative backdrop-blur-md bg-gradient-to-br from-[#12121a]/80 to-[#1a1a2e]/80 border border-[#6c63ff]/30 rounded-xl overflow-hidden transition-all duration-300 hover:border-[#00d4ff] hover:shadow-2xl hover:shadow-[#00d4ff]/40 transform hover:-translate-y-2"
                                style={{
                                    animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`
                                }}
                            >
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#6c63ff]/0 to-[#00d4ff]/0 group-hover:from-[#6c63ff]/15 group-hover:to-[#00d4ff]/15 transition-all duration-300"></div>

                                {/* Content */}
                                <div className="relative z-10 p-6 h-full flex flex-col">
                                    {/* Title with Tag */}
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-bold text-[#e0e0e0] group-hover:text-[#00d4ff] transition-colors flex-1">
                                            {project.title}
                                        </h3>
                                        {project.tag && (
                                            <span className="ml-2 px-3 py-1 text-xs font-semibold bg-[#6c63ff] text-white rounded-full whitespace-nowrap">
                                                {project.tag}
                                            </span>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <p className="text-[#c0c0c0] text-sm leading-relaxed mb-4 min-h-[60px] flex-grow">
                                        {project.cardDescription || project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#6c63ff]/20 text-[#00d4ff] border border-[#6c63ff]/30 group-hover:border-[#00d4ff]/50 transition-colors"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.technologies.length > 4 && (
                                            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#6c63ff]/20 text-[#00d4ff] border border-[#6c63ff]/30">
                                                +{project.technologies.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-3 mt-auto">
                                        <button
                                            onClick={() => setSelectedProject(project)}
                                            className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#00d4ff]/90 to-[#6c63ff]/90 hover:from-[#00d4ff] hover:to-[#6c63ff] hover:shadow-lg hover:shadow-[#00d4ff]/60 rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95"
                                        >
                                            📋 Details
                                        </button>
                                        {project.liveLink && (
                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] hover:shadow-lg hover:shadow-[#6c63ff]/60 rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95"
                                            >
                                                🚀 Live
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Project Modal */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </>
    );
};

export default Projects;