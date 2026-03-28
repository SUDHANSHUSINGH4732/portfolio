import React, { useState } from 'react';

const AnimatedLaptop = () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div
            className="fixed right-10 bottom-20 cursor-pointer z-5 animate-float"
            onClick={() => setIsOpen(!isOpen)}
            style={{
                animation: 'float 6s ease-in-out infinite',
            }}
        >
            {/* Laptop Container */}
            <div className="relative w-64 h-40">
                {/* Base/Stand */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-2 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] rounded-full blur-sm"></div>

                {/* Main Body - Bottom Part */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-56 h-12 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] rounded-b-3xl border-2 border-[#6c63ff]/50 shadow-xl shadow-[#6c63ff]/20">
                    <div className="flex justify-center items-center h-full">
                        <div className="w-48 h-8 bg-[#0a0a0f] rounded-b-2xl"></div>
                    </div>
                </div>

                {/* Screen with Lid - Animated */}
                <div
                    className="absolute bottom-14 left-1/2 transform -translate-x-1/2 w-56 h-32 bg-gradient-to-br from-[#2d2d4a] to-[#1a1a2e] rounded-t-2xl border-2 border-[#6c63ff]/50 shadow-2xl shadow-[#6c63ff]/30 transition-all duration-700 origin-bottom"
                    style={{
                        transform: isOpen
                            ? 'translateX(-50%) rotateX(0deg)'
                            : 'translateX(-50%) rotateX(85deg) translateZ(-20px)',
                        backfaceVisibility: 'hidden',
                    }}
                >
                    {/* Screen Content */}
                    <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-t-xl">
                        {isOpen ? (
                            <div className="w-full h-full bg-gradient-to-b from-[#0a0a0f] via-[#6c63ff]/10 to-[#00d4ff]/10 rounded-t-xl flex flex-col items-center justify-center p-4">
                                <div className="text-[#00d4ff] text-xs font-mono text-center mb-2">
                                    $ Portfolio
                                </div>
                                <div className="text-[#6c63ff] text-xs font-mono text-center">
                                    {'> '}Sudhanshu Singh
                                </div>
                                <div className="mt-2 flex gap-1">
                                    <div className="w-1 h-1 rounded-full bg-[#6c63ff] animate-pulse"></div>
                                    <div className="w-1 h-1 rounded-full bg-[#00d4ff] animate-pulse delay-100"></div>
                                    <div className="w-1 h-1 rounded-full bg-[#6c63ff] animate-pulse delay-200"></div>
                                </div>
                            </div>
                        ) : (
                            <div className="w-full h-full bg-black rounded-t-xl flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-[#6c63ff] animate-pulse"></div>
                            </div>
                        )}
                    </div>

                    {/* Screen Bezel */}
                    <div className="absolute inset-0 rounded-t-xl border border-[#6c63ff]/20 pointer-events-none"></div>
                </div>

                {/* Keyboard Area - Bottom */}
                <div
                    className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-56 h-12 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] rounded-b-2xl border-2 border-[#6c63ff]/50 transition-all duration-700"
                    style={{
                        opacity: isOpen ? 1 : 0.3,
                    }}
                >
                    <div className="w-full h-full flex items-center justify-center gap-1 p-2">
                        <div className="flex-1 h-6 bg-[#6c63ff]/20 rounded border border-[#6c63ff]/30"></div>
                        <div className="flex-1 h-6 bg-[#00d4ff]/20 rounded border border-[#00d4ff]/30"></div>
                        <div className="flex-1 h-6 bg-[#6c63ff]/20 rounded border border-[#6c63ff]/30"></div>
                    </div>
                </div>

                {/* Camera Notch */}
                <div
                    className="absolute top-2 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-black rounded-full border border-[#6c63ff]/30 transition-all duration-700"
                    style={{
                        opacity: isOpen ? 0.5 : 0.1,
                    }}
                ></div>

                {/* Click Indicator */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-[#00d4ff] text-xs font-mono opacity-60 hover:opacity-100 transition-opacity">
                    {isOpen ? 'Click to close' : 'Click to open'}
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-t-2xl border-2 border-transparent bg-gradient-to-r from-[#6c63ff]/0 via-[#00d4ff]/10 to-[#6c63ff]/0 rounded-t-2xl pointer-events-none"></div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px) translateX(-50%);
                    }
                    50% {
                        transform: translateY(-20px) translateX(-50%);
                    }
                }

                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default AnimatedLaptop;
