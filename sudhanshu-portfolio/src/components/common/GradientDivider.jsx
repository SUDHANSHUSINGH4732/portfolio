import React from 'react';

const GradientDivider = () => {
    return (
        <div className="relative py-12 px-4 overflow-hidden">
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#6c63ff] to-transparent"></div>
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent blur-sm" style={{ top: '1px' }}></div>
        </div>
    );
};

export default GradientDivider;