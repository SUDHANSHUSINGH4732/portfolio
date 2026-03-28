import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const SocialLinks = () => {
    const socialLinks = [
        {
            icon: FaGithub,
            url: 'https://github.com/SUDHANSHUSINGH4732',
            label: 'GitHub',
        },
        {
            icon: FaLinkedin,
            url: 'https://linkedin.com/in/sudhanshu-singh-621130226',
            label: 'LinkedIn',
        },
        {
            icon: FaEnvelope,
            url: 'mailto:sudhanshusingh993614@gmail.com',
            label: 'Email',
        },
    ];

    return (
        <div className="flex gap-4 justify-center md:justify-start">
            {socialLinks.map((link, idx) => {
                const Icon = link.icon;
                const isEmail = link.label === 'Email';
                return (
                    <a
                        key={idx}
                        href={link.url}
                        target={!isEmail ? '_blank' : '_self'}
                        rel={!isEmail ? 'noopener noreferrer' : ''}
                        className="group relative"
                        title={link.label}
                    >
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#6c63ff]/20 to-[#00d4ff]/20 border border-[#6c63ff]/40 text-[#e0e0e0] hover:text-[#00d4ff] transition-all duration-300 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-[#6c63ff]/30">
                            <Icon size={20} />
                        </div>
                    </a>
                );
            })}
        </div>
    );
};

export default SocialLinks;