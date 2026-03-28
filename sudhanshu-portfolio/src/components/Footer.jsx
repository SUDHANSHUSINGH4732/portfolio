import React from 'react';
import SocialLinks from './common/SocialLinks';

const Footer = () => {
    return (
        <footer className="bg-[#12121a]/80 border-t border-[#6c63ff]/20 text-[#e0e0e0] py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    {/* Branding */}
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">Sudhanshu Singh</h3>
                        <p className="text-sm text-[#a0a0a0] mt-1">Python Developer | Fintech Specialist</p>
                    </div>

                    {/* Download Resume Button */}
                    <a
                        href="/Sudhanshu_Singh_Resume.pdf"
                        download="Sudhanshu_Singh_Resume.pdf"
                        className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#00d4ff]/80 to-[#6c63ff]/80 text-[#0a0a0f] font-semibold hover:from-[#00d4ff] hover:to-[#6c63ff] hover:shadow-lg hover:shadow-[#00d4ff]/50 transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap"
                    >
                        📥 Download Resume
                    </a>

                    {/* Social Links */}
                    <div className="flex gap-4">
                        <SocialLinks />
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#6c63ff]/30 to-transparent my-6"></div>

                {/* Footer Text */}
                <div className="text-center text-sm text-[#a0a0a0]">
                    <p>© 2026 Sudhanshu Singh. All rights reserved.</p>
                    <p className="mt-2">Built with <span className="text-[#00d4ff]">React</span> & <span className="text-[#6c63ff]">Tailwind CSS</span></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;