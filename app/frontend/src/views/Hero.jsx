import React, { useState, useEffect, useRef } from 'react';

const Hero = ({ data }) => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const terminalRef = useRef(null);
    const inputRef = useRef(null);

    const asciiArt = `
  ____  ___ ____  _   _ _     
 | __ )|_ _|  _ \\| | | | |    
 |  _ \\ | || |_) | | | | |    
 | |_) || ||  __/| |_| | |___ 
 |____/|___|_|    \\___/|_____|
`;

    // Initial welcome message
    useEffect(() => {
        setHistory([
            {
                type: 'output',
                content: (
                    <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-2 text-lg md:text-xl">
                            <span className="text-terminal-green">bipul@portfolio:~$</span>
                            <span className="typing-effect">echo $WELCOME_MESSAGE</span>
                        </div>
                        <div className="text-terminal-green font-bold text-[10px] md:text-sm leading-tight whitespace-pre overflow-x-auto select-none scrollbar-hide">
                            {asciiArt}
                        </div>
                        <h2 className="text-xl md:text-3xl font-bold text-white">
                            <span className="text-terminal-blue">&gt;</span> Software Developer & Data Enthusiast
                        </h2>
                        <div className="text-gray-400 italic">
                            Type "help" to see available commands, or scroll down to explore.
                        </div>
                    </div>
                )
            }
        ]);
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [history]);

    // Focus input on click
    const handleTerminalClick = () => {
        inputRef.current?.focus();
    };

    const handleCommand = async (cmd) => {
        const cleanCmd = cmd.trim();
        if (!cleanCmd) return;

        // Add command to history immediately
        setHistory(prev => [...prev, { type: 'command', content: cleanCmd }]);

        try {
            const res = await fetch('/api/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command: cleanCmd })
            });

            const data = await res.json();

            if (data.type === 'clear') {
                setHistory([]);
                return;
            }

            let outputContent;

            switch (data.type) {
                case 'text':
                case 'error':
                    outputContent = (
                        <div className={`whitespace-pre-wrap ${data.type === 'error' ? 'text-red-400' : 'text-gray-300'}`}>
                            {data.output}
                        </div>
                    );
                    break;

                case 'link':
                    outputContent = (
                        <div className="text-gray-300">
                            {data.text && <div className="mb-1">{data.text}</div>}
                            <a href={data.output} target="_blank" rel="noopener noreferrer" className="text-terminal-blue underline">
                                {data.output}
                            </a>
                        </div>
                    );
                    break;

                case 'navigate':
                    outputContent = (
                        <div className="text-gray-300">
                            {data.output}
                        </div>
                    );
                    setTimeout(() => {
                        document.getElementById(data.target)?.scrollIntoView({ behavior: 'smooth' });
                    }, 500);
                    break;

                default:
                    outputContent = <div className="text-gray-300">{JSON.stringify(data)}</div>;
            }

            setHistory(prev => [...prev, { type: 'output', content: outputContent }]);

        } catch (error) {
            setHistory(prev => [...prev, {
                type: 'output',
                content: <div className="text-red-400">Error connecting to server.</div>
            }]);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-4 md:px-12 pt-24 pb-12" onClick={handleTerminalClick}>
            <div className="w-full max-w-4xl">
                <div
                    ref={terminalRef}
                    className="w-full max-w-4xl bg-slate-950/60 backdrop-blur-xl rounded-lg shadow-2xl overflow-hidden border border-white/10 font-mono h-[60vh] md:h-[70vh] flex flex-col relative z-20"
                    onClick={handleTerminalClick}
                >
                    {/* Terminal Header */}
                    <div className="bg-[#2d2d2d]/80 backdrop-blur px-4 py-2 flex items-center justify-between border-b border-white/5 sticky top-0 z-10">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors"></div>
                        </div>
                        <div className="ml-4 text-xs text-gray-400 flex-1 text-center">bipul — -zsh — 80x24</div>
                    </div>

                    {/* Terminal Content */}
                    <div
                        ref={terminalRef}
                        className="p-6 md:p-8 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent space-y-2 text-[#c5c6c7]"
                    >
                        {history.map((item, index) => (
                            <div key={index} className="break-words">
                                {item.type === 'command' ? (
                                    <div className="flex items-center gap-2">
                                        <span className="text-terminal-green shrink-0">bipul@portfolio:~$</span>
                                        <span className="text-white">{item.content}</span>
                                    </div>
                                ) : (
                                    <div className="ml-0 md:ml-0">{item.content}</div>
                                )}
                            </div>
                        ))}

                        {/* Input Line */}
                        <div className="flex items-center gap-2">
                            <span className="text-terminal-green shrink-0">bipul@portfolio:~$</span>
                            <div className="relative flex-1">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    className="w-full bg-transparent border-none outline-none text-white focus:ring-0 p-0 m-0"
                                    autoFocus
                                    spellCheck={false}
                                    autoComplete="off"
                                />
                                {input === '' && (
                                    <span className="animate-pulse w-2.5 h-5 bg-gray-500 inline-block align-middle absolute left-0 top-0 pointer-events-none"></span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
