import React, { useState } from 'react';
import { Send, Mail, Phone, Github, Linkedin, Download } from 'lucide-react';

const Contact = ({ social }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState('idle'); // idle, sending, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 3000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="scroll-mt-24 flex justify-center w-full pb-20">
            <div className="w-full max-w-4xl">
                <div className="bg-slate-950/60 backdrop-blur-xl rounded-lg shadow-2xl border border-white/10 overflow-hidden font-mono transform transition-transform duration-500 hover:-translate-y-2">
                    <div className="bg-[#2d2d2d]/80 backdrop-blur px-4 py-2 flex items-center justify-between border-b border-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-gray-400 text-xs">contact — mail</div>
                        <div className="w-12"></div>
                    </div>

                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12 text-[#c5c6c7]">
                        <div>
                            <div className="mb-6 text-terminal-green text-sm">
                                From: visitor@portfolio<br />
                                To: bipul@portfolio<br />
                                Subject: New Opportunity
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="flex flex-col space-y-1">
                                    <label htmlFor="name" className="text-xs text-gray-500">name=</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="bg-[#2d2d2d] border border-gray-700 rounded p-2 text-white focus:border-terminal-green outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div className="flex flex-col space-y-1">
                                    <label htmlFor="email" className="text-xs text-gray-500">email=</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="bg-[#2d2d2d] border border-gray-700 rounded p-2 text-white focus:border-terminal-green outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div className="flex flex-col space-y-1">
                                    <label htmlFor="message" className="text-xs text-gray-500">message=</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="bg-[#2d2d2d] border border-gray-700 rounded p-2 text-white focus:border-terminal-green outline-none transition-colors resize-none"
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="flex items-center justify-center gap-2 bg-terminal-green/10 text-terminal-green border border-terminal-green px-6 py-2 rounded hover:bg-terminal-green/20 transition-all w-full md:w-auto"
                                >
                                    <Send size={16} />
                                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                                </button>
                                {status === 'success' && <p className="text-terminal-green text-sm">Message sent successfully!</p>}
                                {status === 'error' && <p className="text-red-500 text-sm">Failed to send message. Please try again.</p>}
                            </form>
                        </div>

                        <div className="border-l border-gray-800 pl-0 md:pl-12 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
                                <div className="space-y-4">
                                    {social?.email && (
                                        <a href={social.email} className="flex items-center gap-3 text-gray-400 hover:text-terminal-green transition-colors">
                                            <Mail size={20} />
                                            <span>{social.email.replace('mailto:', '')}</span>
                                        </a>
                                    )}
                                    {social?.phone && (
                                        <a href={social.phone} className="flex items-center gap-3 text-gray-400 hover:text-terminal-green transition-colors">
                                            <Phone size={20} />
                                            <span>{social.phone.replace('tel:', '')}</span>
                                        </a>
                                    )}
                                    {social?.github && (
                                        <a href={social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-terminal-green transition-colors">
                                            <Github size={20} />
                                            <span>GitHub</span>
                                        </a>
                                    )}
                                    {social?.linkedin && (
                                        <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-terminal-green transition-colors">
                                            <Linkedin size={20} />
                                            <span>LinkedIn</span>
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="mt-12">
                                <a
                                    href="/resume.pdf"
                                    download="Bipul_Kumar_Resume.pdf"
                                    className="flex items-center justify-center gap-3 bg-[#e6f1ff] text-[#0b0c10] px-6 py-3 rounded font-bold hover:bg-white transition-colors w-full"
                                >
                                    <Download size={20} />
                                    <span>Download Resume</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="mt-20 text-center text-gray-600 text-sm font-mono">
                    Original Design by Bipul Kumar &copy; 2026
                </footer>
            </div>
        </section>
    );
};

export default Contact;
