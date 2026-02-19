import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const About = ({ data }) => {
    return (
        <section id="about" className="scroll-mt-24 w-full max-w-7xl mx-auto relative px-4 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-0">

            {/* Image Layer - Pops out to the left (Mobile: Top, Desktop: Left) */}
            <div className="w-full md:w-1/2 relative z-10 translate-x-0 md:translate-x-12 order-1 md:order-1 group hover:z-50 transition-all duration-300 mb-8 md:mb-0">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-800 transform rotate-0 md:-rotate-3 transition-all duration-500 ease-out group-hover:rotate-2 group-hover:scale-105 group-hover:shadow-[0_20px_50px_rgba(74,222,128,0.2)]">
                    <div className="absolute inset-0 bg-terminal-green/10 z-10 pointer-events-none"></div>
                    <img
                        src="/assets/about_term.svg"
                        alt="About Me Terminal"
                        className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                    />
                </div>
            </div>

            {/* Terminal Card - Stays on right (Mobile: Bottom, Desktop: Right) */}
            <div className="w-full md:w-2/3 relative z-20 order-2 md:order-2">
                <div className="bg-slate-950/60 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10 overflow-hidden font-mono transform transition-transform duration-500 hover:-translate-y-2">
                    <div className="bg-[#2d2d2d]/80 backdrop-blur px-4 py-2 flex items-center justify-between border-b border-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-gray-400 text-xs">about.txt — nano</div>
                        <div className="w-12"></div>
                    </div>

                    <div className="p-8 text-[#c5c6c7]">
                        <div className="mb-6 text-sm text-gray-500 border-b border-gray-700 pb-2">
                            GNU nano 7.2 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; File: about.txt
                        </div>

                        <p className="text-lg leading-relaxed mb-8">
                            {data?.about}
                        </p>

                        <div className="flex gap-6 mt-8">
                            {data?.social?.github && (
                                <a href={data.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-terminal-green hover:text-white transition-colors">
                                    <Github size={20} />
                                    <span>GitHub</span>
                                </a>
                            )}
                            {data?.social?.linkedin && (
                                <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-terminal-blue hover:text-white transition-colors">
                                    <Linkedin size={20} />
                                    <span>LinkedIn</span>
                                </a>
                            )}
                            {data?.social?.email && (
                                <a href={data.social.email} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                                    <Mail size={20} />
                                    <span>Email</span>
                                </a>
                            )}
                        </div>

                        <div className="mt-12 pt-2 border-t border-gray-700 text-xs text-center text-gray-500">
                            ^G Get Help  ^O Write Out  ^W Where Is  ^K Cut Text  ^J Justify  ^C Cur Pos
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
