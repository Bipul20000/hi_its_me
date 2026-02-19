
import React from 'react';

const Experience = ({ experience, education }) => {
    return (
        <section id="experience" className="scroll-mt-24 w-full max-w-7xl mx-auto relative px-4 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-0">

            {/* Terminal Card - Stays on left (Mobile: Bottom, Desktop: Left) */}
            <div className="w-full md:w-2/3 relative z-20 order-2 md:order-1">
                <div className="bg-slate-950/60 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10 overflow-hidden font-mono transform transition-transform duration-500 hover:-translate-y-2">
                    <div className="bg-[#2d2d2d]/80 backdrop-blur px-4 py-2 flex items-center justify-between border-b border-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-gray-400 text-xs">cat work.log</div>
                        <div className="w-12"></div>
                    </div>

                    <div className="p-8 text-[#c5c6c7] font-mono text-sm md:text-base">
                        <div className="mb-6 text-terminal-green">
                            bipul@portfolio:~$ cat work.log
                        </div>

                        <div className="space-y-12 border-l border-gray-700 ml-2 pl-6 relative">
                            {experience?.map((role, idx) => (
                                <div key={idx} className="relative">
                                    <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-terminal-blue ring-4 ring-[#1e1e1e]"></span>
                                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                        <h3 className="text-white font-bold text-lg">
                                            {role.role} <span className="text-terminal-green">@ {role.company}</span>
                                        </h3>
                                        <span className="text-gray-500 text-sm bg-[#2d2d2d] px-2 py-0.5 rounded">
                                            {role.duration}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 leading-relaxed">
                                        {role.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div id="education" className="mt-12 mb-6 text-terminal-green border-t border-gray-800 pt-8">
                            bipul@portfolio:~$ cat education.log
                        </div>

                        <div className="space-y-8 border-l border-gray-700 ml-2 pl-6 relative">
                            {education?.map((edu, idx) => (
                                <div key={idx} className="relative">
                                    <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-yellow-500 ring-4 ring-[#1e1e1e]"></span>
                                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-1">
                                        <h4 className="text-white font-bold">
                                            {edu.institution}
                                        </h4>
                                        <span className="text-gray-500 text-sm">
                                            {edu.duration}
                                        </span>
                                    </div>
                                    <div className="text-terminal-green mb-1">{edu.degree}</div>
                                    <div className="text-gray-500 text-sm">Score: {edu.score}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 animate-pulse text-terminal-green">
                            bipul@portfolio:~$ <span className="w-2 h-4 bg-gray-500 inline-block align-middle ml-1"></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Layer - Pops out to the right (Mobile: Top, Desktop: Right) */}
            <div className="w-full md:w-1/2 relative z-10 translate-x-0 md:-translate-x-12 order-1 md:order-2 group hover:z-50 transition-all duration-300">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-800 transform rotate-0 md:rotate-2 transition-all duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105 group-hover:shadow-[0_20px_50px_rgba(248,113,113,0.2)]">
                    <div className="absolute inset-0 bg-red-900/10 z-10 pointer-events-none"></div>
                    <img
                        src="/assets/exp_term.svg"
                        alt="Server Room"
                        className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                    />
                </div>
            </div>

        </section>
    );
};

export default Experience;
