import React from 'react';

const Skills = ({ data }) => {
    if (!data) return null;

    return (
        <section id="skills" className="scroll-mt-24 w-full max-w-7xl mx-auto relative px-4 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-0">

            {/* Terminal Card - Stays on left */}
            <div className="w-full md:w-2/3 relative z-20 order-2 md:order-1">
                <div className="bg-slate-950/60 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10 overflow-hidden font-mono transform transition-transform duration-500 hover:-translate-y-2">
                    <div className="bg-[#2d2d2d]/80 backdrop-blur px-4 py-2 flex items-center justify-between border-b border-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-gray-400 text-xs">skills.sh — zsh</div>
                        <div className="w-12"></div>
                    </div>

                    <div className="p-8 text-[#c5c6c7]">
                        <div className="space-y-8">
                            {Object.entries(data).map(([category, skills], index) => (
                                <div key={index}>
                                    <div className="flex items-center gap-2 mb-4 text-sm md:text-base">
                                        <span className="text-terminal-green">➜</span>
                                        <span className="text-terminal-blue">~</span>
                                        <span className="text-white">echo ${category.toUpperCase()}</span>
                                    </div>

                                    <div className="flex flex-wrap gap-3 pl-6">
                                        {skills.map((skill, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-[#2d2d2d] text-terminal-green border border-terminal-green/30 px-3 py-1 rounded-full text-sm hover:bg-terminal-green/10 transition-colors cursor-default"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div className="flex items-center gap-2 mt-8 animate-pulse">
                                <span className="text-terminal-green">➜</span>
                                <span className="text-terminal-blue">~</span>
                                <span className="w-2 h-5 bg-gray-500"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Layer - Pops out to the right (Mobile: Top, Desktop: Right) */}
            <div className="w-full md:w-1/2 relative z-10 translate-x-0 md:-translate-x-12 order-1 md:order-2 group hover:z-50 transition-all duration-300">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-800 transform rotate-0 md:rotate-3 transition-all duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105 group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.2)]">
                    <div className="absolute inset-0 bg-terminal-blue/10 z-10 pointer-events-none"></div>
                    <img
                        src="/assets/skills_term.svg"
                        alt="Skills Visualization"
                        className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                    />
                </div>
            </div>

        </section>
    );
};

export default Skills;
