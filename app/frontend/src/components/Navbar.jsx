import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0b0c10]/90 backdrop-blur-sm border-b border-terminal-text/10 py-4 px-6 md:px-12 flex justify-between items-center text-terminal-text">
            <div className="font-mono font-bold text-xl text-terminal-green tracking-tighter hover:text-terminal-blue transition-colors cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                &gt;_ bipul_kumar
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 font-mono text-sm">
                {['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((item) => (
                    <button
                        key={item}
                        onClick={() => scrollToSection(item.toLowerCase())}
                        className="hover:text-terminal-green transition-colors uppercase tracking-widest"
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="hidden md:flex">
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-terminal-green text-terminal-green px-4 py-2 rounded font-mono text-sm hover:bg-terminal-green hover:text-[#0b0c10] transition-all duration-300"
                >
                    <span>Resume</span>
                    <Download size={16} />
                </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-terminal-green hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-[#0b0c10] border-b border-terminal-text/10 p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-2 duration-200 md:hidden">
                    {['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-left py-2 hover:text-terminal-green transition-colors uppercase tracking-widest font-mono border-l-2 border-transparent hover:border-terminal-green pl-2"
                        >
                            {item}
                        </button>
                    ))}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 border border-terminal-green text-terminal-green px-4 py-2 rounded font-mono text-sm hover:bg-terminal-green hover:text-[#0b0c10] transition-all duration-300 w-fit mt-2"
                    >
                        <span>Download Resume</span>
                        <Download size={16} />
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
