import React, { useState } from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('hero');

    const navItems = [
        { label: 'Home', to: 'hero' },
        { label: 'Experience', to: 'experience' },
        { label: 'Projects', to: 'projects' },
        { label: 'Skills', to: 'skills' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#12121a]/80 text-[#e0e0e0] border-b border-[#6c63ff]/20">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#6c63ff] rounded-full"></div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">Sudhanshu Singh</h1>
                </div>

                {/* Navigation Links */}
                <ul className="hidden md:flex space-x-1 items-center">
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <Link
                                to={item.to}
                                smooth={true}
                                duration={500}
                                onSetActive={() => setActiveSection(item.to)}
                                className={`px-4 py-2 rounded-lg cursor-pointer transition-all font-medium ${activeSection === item.to
                                    ? 'bg-[#6c63ff] text-white shadow-lg shadow-[#6c63ff]/50'
                                    : 'text-[#e0e0e0] hover:text-[#00d4ff] hover:bg-[#6c63ff]/10'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    {/* Resume Download Button */}
                    <li className="ml-4 pl-4 border-l border-[#6c63ff]/30">
                        <a
                            href="/Sudhanshu_Singh_Resume.pdf"
                            download="Sudhanshu_Singh_Resume.pdf"
                            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#6c63ff] text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#00d4ff]/50 transition-all transform hover:scale-105 active:scale-95"
                        >
                            📥 Resume
                        </a>
                    </li>
                </ul>

                {/* Mobile Menu */}
                <div className="md:hidden flex items-center space-x-2">
                    <a href="https://github.com/SUDHANSHUSINGH4732" target="_blank" rel="noopener noreferrer" className="text-[#00d4ff] hover:text-[#6c63ff]">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;