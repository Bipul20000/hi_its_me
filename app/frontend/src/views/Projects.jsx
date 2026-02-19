import React from 'react';
import { Github, Folder, ExternalLink } from 'lucide-react';

const Projects = ({ data }) => {
    if (!data) return null;

    return (
        <section id="projects" className="scroll-mt-24 w-full max-w-7xl mx-auto relative px-4 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-0">

            {/* Image Layer - Pops out to the left (Mobile: Top, Desktop: Left) */}
            <div className="w-full md:w-1/2 relative z-10 translate-x-0 md:translate-x-12 order-1 md:order-1 group hover:z-50 transition-all duration-300">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-800 transform rotate-0 md:-rotate-2 transition-all duration-500 ease-out group-hover:rotate-2 group-hover:scale-105 group-hover:shadow-[0_20px_50px_rgba(168,85,247,0.2)]">
                    <div className="absolute inset-0 bg-purple-900/10 z-10 pointer-events-none"></div>
                    <img
                        src="/assets/projects_term.svg"
                        alt="Projects Dashboard"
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
                        <div className="text-gray-400 text-xs">projects/ — finder</div>
                        <div className="w-12"></div>
                    </div>

                    <div className="p-8 bg-[#1e1e1e]">
                        <div className="flex items-center gap-2 text-gray-500 mb-6 text-sm">
                            <Folder size={16} />
                            <span>/Users/bipul/projects</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.map((project, index) => (
                                <div key={index} className="bg-[#252526] p-6 rounded-lg border border-gray-700 hover:border-terminal-green transition-colors group flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-2 bg-[#333] rounded text-terminal-green">
                                            <Folder size={24} />
                                        </div>
                                        <div className="flex gap-3">
                                            {project.githubUrl && (
                                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <Github size={20} />
                                                </a>
                                            )}
                                            {project.liveUrl && (
                                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <ExternalLink size={20} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-terminal-green transition-colors">
                                        {project.name}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-700/50">
                                        {project.tech.split(',').map((tech, i) => (
                                            <span key={i} className="text-xs text-terminal-blue bg-terminal-blue/10 px-2 py-1 rounded">
                                                {tech.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 text-gray-500 text-sm flex justify-between px-2">
                            <span>{data.length} items</span>
                            <span>Available Space: 40 TB</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
