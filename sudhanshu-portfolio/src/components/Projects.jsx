import React, { useCallback, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { projects as projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';
import { Reveal } from './common/MotionEffects';

const categories = ['All work', 'Document AI', 'Backend & APIs', 'Infrastructure'];

const visualFor = (project) => {
    const title = project.title.toLowerCase();
    if (title.includes('ocr')) return {
        label: 'DOCUMENT INTELLIGENCE', accent: '#d4f78a',
        nodes: [['document', 'Document', 'IMAGE / PDF'], ['model', 'OCR + T5', 'EXTRACT & STRUCTURE'], ['code', 'Structured data', 'JSON RESPONSE']],
    };
    if (title.includes('esign')) return {
        label: 'SECURE DOCUMENT SIGNING', accent: '#b6c9ff',
        nodes: [['document', 'Upload', 'PDF DOCUMENT'], ['shield', 'Authenticate', 'OTP VERIFICATION'], ['check', 'Signed & stored', 'AWS S3']],
    };
    if (title.includes('rekyc')) return {
        label: 'IDENTITY & COMPLIANCE', accent: '#b8dace',
        nodes: [['person', 'Identity', 'KYC RECORD'], ['shield', 'Secure update', 'AES ENCRYPTION'], ['database', 'Audit trail', 'VERIFIED CHANGES']],
    };
    if (title.includes('ipo')) return {
        label: 'AUTOMATED BID PROCESSING', accent: '#f0ce9d',
        nodes: [['chart', 'Place a bid', 'INVESTOR REQUEST'], ['clock', 'Schedule', 'APSCHEDULER'], ['check', 'Submit', 'NSE / BSE']],
    };
    if (title.includes('closure')) return {
        label: 'DIGITAL ACCOUNT WORKFLOWS', accent: '#d5b7e8',
        nodes: [['person', 'Request', 'ACCOUNT REVIEW'], ['document', 'Sign', 'DIGITAL ESIGN'], ['check', 'Complete', 'SECURE ARCHIVE']],
    };
    return {
        label: 'INFRASTRUCTURE & DELIVERY', accent: '#a5cde6',
        nodes: [['code', 'Build & test', 'BITBUCKET PIPELINES'], ['server', 'Deploy', 'DOCKER + GUNICORN'], ['database', 'Distribute', 'NGINX + NFS']],
    };
};

function DiagramIcon({ type }) {
    const paths = {
        document: <><path d="M-9-13H3l6 6v20H-9Z" /><path d="M3-13v6h6M-4 0h8M-4 5h8M-4 10h4" /></>,
        model: <><rect x="-10" y="-10" width="20" height="20" rx="4" /><path d="M-4-16v6M4-16v6M-4 10v6M4 10v6M-16-4h6M-16 4h6M10-4h6M10 4h6M-4-4h8v8h-8Z" /></>,
        code: <><path d="m-7-8-8 8 8 8M7-8l8 8-8 8M3-12l-6 24" /></>,
        shield: <><path d="m0-14 12 5v9c0 7-12 14-12 14S-12 7-12 0v-9Z" /><path d="m-5 0 4 4 7-8" /></>,
        check: <><circle r="14" /><path d="m-6 0 4 4 8-9" /></>,
        person: <><circle cy="-7" r="6" /><path d="M-12 14v-3a12 12 0 0 1 24 0v3" /></>,
        database: <><ellipse cy="-9" rx="12" ry="5" /><path d="M-12-9V9c0 7 24 7 24 0V-9M-12 0c0 7 24 7 24 0" /></>,
        chart: <><path d="M-13-13v26h27M-7 7V0M0 7V-6M7 7v-18" /></>,
        clock: <><circle r="14" /><path d="M0-8v9l6 4" /></>,
        server: <><rect x="-14" y="-12" width="28" height="10" rx="3" /><rect x="-14" y="2" width="28" height="10" rx="3" /><path d="M-8-7h1M-8 7h1M1-7h7M1 7h7" /></>,
    };
    return <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</g>;
}

function ProjectVisual({ project }) {
    const visual = visualFor(project);
    return (
        <div className="project-art" aria-hidden="true">
            <svg viewBox="0 0 480 196" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 49H480M0 98H480M0 147H480M80 0V196M160 0V196M240 0V196M320 0V196M400 0V196" stroke="#738677" strokeOpacity=".07" />
                <text x="24" y="27" fill="#9baba1" fontSize="8" letterSpacing="1.7" fontFamily="monospace">{visual.label}</text>
                <path className="project-flow" d="M114 93H205M274 93H365" stroke={visual.accent} strokeOpacity=".5" strokeDasharray="3 5" />
                <path d="m198 89 7 4-7 4m160-8 7 4-7 4" stroke={visual.accent} strokeOpacity=".7" />
                {visual.nodes.map(([icon, label, sublabel], index) => (
                    <g key={label} transform={'translate(' + (80 + index * 160) + ' 93)'}>
                        <rect x="-31" y="-31" width="62" height="62" rx="14" fill="#181f19" stroke={visual.accent} strokeOpacity={index === 1 ? '.6' : '.25'} />
                        <g color={visual.accent}><DiagramIcon type={icon} /></g>
                        <text y="57" fill="#e9ede4" fontSize="11" fontFamily="inherit" textAnchor="middle">{label}</text>
                        <text y="73" fill="#96a69c" fontSize="7" letterSpacing=".8" fontFamily="monospace" textAnchor="middle">{sublabel}</text>
                    </g>
                ))}
            </svg>
        </div>
    );
}

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All work');
    const [selectedProject, setSelectedProject] = useState(null);
    const closeProject = useCallback(() => setSelectedProject(null), []);
    const visibleProjects = projectsData.filter((project) => activeCategory === 'All work' || project.category === activeCategory);

    return (
        <>
            <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
                <div className="section-shell">
                    <Reveal className="section-heading">
                        <div>
                            <p className="eyebrow">01 / SELECTED WORK</p>
                            <h2 id="projects-heading">Selected projects.</h2>
                        </div>
                        <p>Professional work at Meon Technologies. Explore the problems I worked on, my backend contributions, and the results.</p>
                    </Reveal>

                    <div className="project-filters" role="group" aria-label="Filter projects by expertise">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={'filter-button' + (activeCategory === category ? ' is-active' : '')}
                                aria-pressed={activeCategory === category}
                                aria-controls="project-grid"
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                                <span className="filter-count">{category === 'All work' ? projectsData.length : projectsData.filter((project) => project.category === category).length}</span>
                            </button>
                        ))}
                    </div>
                    <p className="project-access-note">Company platform links open external sites and may require an account.</p>
                    <p className="sr-only" role="status">Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} in {activeCategory}.</p>

                    <div className="project-grid" id="project-grid">
                        {visibleProjects.map((project, index) => (
                            <Reveal as="article" key={project.title} className="project-card" delay={(index % 2) * 90} interactive>
                                <ProjectVisual project={project} />
                                <div className="project-content">
                                    <div className="project-meta">
                                        <p className="eyebrow">{project.eyebrow || project.category}</p>
                                        <span className="project-index">{String(projectsData.indexOf(project) + 1).padStart(2, '0')}</span>
                                    </div>
                                    <h3>{project.title}</h3>
                                    <p className="project-description">{project.cardDescription || project.description}</p>
                                    <p className="project-contribution"><span>My focus</span>{project.contribution}</p>
                                    {project.outcome && <p className="project-outcome"><FiCheck aria-hidden="true" />{project.outcome}</p>}
                                    <div className="project-tags" aria-label="Technologies">
                                        {project.technologies.slice(0, 4).map((tech) => <span key={tech} className="tag">{tech}</span>)}
                                        {project.technologies.length > 4 && <span className="tag" aria-label={(project.technologies.length - 4) + ' more technologies in project details'}>+{project.technologies.length - 4}</span>}
                                    </div>
                                    <div className="project-actions">
                                        <button type="button" className="text-link" onClick={() => setSelectedProject(project)} aria-label={'View details for ' + project.title}>
                                            View details <FiArrowRight aria-hidden="true" />
                                        </button>
                                        {project.liveLink && <a className="project-live" href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={'Visit ' + project.title + ' company platform (opens in a new tab)'}>Company platform <FiArrowUpRight aria-hidden="true" /></a>}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
            {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}
        </>
    );
}
