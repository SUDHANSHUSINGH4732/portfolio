import React, { useEffect } from 'react';
import { MdClose } from 'react-icons/md';

const techColorMap = {
    'Flask': '#00d4ff',
    'PostgreSQL': '#336791',
    'OCR': '#6c63ff',
    'T5': '#FF6B6B',
    'HuggingFace': '#FFD93D',
    'Docker': '#2496ED',
    'Nginx': '#009639',
    'AWS EC2': '#FF9900',
    'AWS S3': '#FF9900',
    'Django': '#092E20',
    'MySQL': '#00758F',
    'Cron Jobs': '#6c63ff',
    'AES Encryption': '#8B4513',
    'Digilocker': '#1e40af',
    'APScheduler': '#FF6B6B',
    'Gunicorn': '#00AA00',
    'NFS': '#6c63ff',
    'DevOps': '#6c63ff',
    'eSign': '#00d4ff',
    'Webhooks': '#00d4ff'
};

export default function ProjectModal({ project, onClose }) {
    if (!project) return null;

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const getTechColor = (tech) => {
        return techColorMap[tech] || '#6c63ff';
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-lg p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            style={{
                animation: 'fadeIn 0.3s ease-out'
            }}
        >
            <div
                className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-gradient-to-br from-slate-900/95 to-slate-800/95 border border-cyan-400/40 shadow-2xl overflow-hidden flex flex-col transform transition-all duration-300 backdrop-blur-xl"
                style={{
                    animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-800/95 backdrop-blur-md border-b border-cyan-400/30 p-6 flex items-start justify-between">
                    <div className="flex-1 pr-4">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
                            {project.title}
                        </h2>
                        <p className="text-gray-300 text-sm">{project.description}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex-shrink-0 p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 transform hover:scale-110"
                        aria-label="Close modal"
                    >
                        <MdClose size={28} className="text-cyan-400" />
                    </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto flex-1 p-6 space-y-6 scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
                    {/* What It Does */}
                    <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                        <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                            <span className="text-2xl">💡</span>
                            What It Does
                        </h3>
                        <p className="text-gray-200 leading-relaxed">
                            {project.details?.whatItDoes || project.description}
                        </p>
                    </div>

                    {/* Supported Documents */}
                    {project.details?.supportedDocuments && (
                        <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                            <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                                <span className="text-2xl">📄</span>
                                Supported Documents
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {project.details.supportedDocuments.map((doc, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-gray-300">
                                        <span className="text-cyan-400 font-bold">✓</span>
                                        <span className="text-sm">{doc}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Modes */}
                    {project.details?.modes && (
                        <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                            <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                                <span className="text-2xl">🔄</span>
                                Integration Modes
                            </h3>
                            <div className="space-y-4">
                                {project.details.modes.map((mode, idx) => (
                                    <div key={idx} className="bg-slate-700/40 border border-purple-400/30 rounded-lg p-4">
                                        <h4 className="font-semibold text-purple-300 mb-3">{mode.title}</h4>
                                        <ol className="space-y-2">
                                            {mode.steps.map((step, stepIdx) => (
                                                <li key={stepIdx} className="text-gray-300 text-sm flex gap-3">
                                                    <span className="min-w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                                        {stepIdx + 1}
                                                    </span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* How It Works */}
                    {project.details?.howItWorks && (
                        <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                            <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                                <span className="text-2xl">⚙️</span>
                                How It Works
                            </h3>
                            <ol className="space-y-2">
                                {project.details.howItWorks.map((step, idx) => (
                                    <li key={idx} className="text-gray-300 text-sm flex gap-3">
                                        <span className="min-w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                            {idx + 1}
                                        </span>
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}

                    {/* Key Features */}
                    {project.details?.keyFeatures && (
                        <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                            <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                                <span className="text-2xl">✨</span>
                                Key Features
                            </h3>
                            <ul className="space-y-2">
                                {project.details.keyFeatures.map((feature, idx) => (
                                    <li key={idx} className="text-gray-300 text-sm flex gap-3">
                                        <span className="text-cyan-400 font-bold mt-0.5">★</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Technologies */}
                    <div className="bg-slate-700/20 border border-cyan-400/20 rounded-xl p-5">
                        <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-3 flex items-center gap-2">
                            <span className="text-2xl">🛠️</span>
                            Technologies
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 rounded-full text-sm font-medium text-slate-900 transition-all duration-200 hover:scale-110 shadow-lg"
                                    style={{
                                        backgroundColor: getTechColor(tech),
                                        opacity: 0.9
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Live Link */}
                    {project.liveLink && (
                        <div className="pt-4 border-t border-cyan-400/20">
                            <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-900 font-semibold hover:shadow-lg hover:shadow-cyan-400/60 transition-all duration-200 transform hover:scale-110 active:scale-95"
                            >
                                🚀 View Live Project
                            </a>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(168, 85, 247, 0.5);
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.8);
        }
      `}</style>
        </div>
    );
}
