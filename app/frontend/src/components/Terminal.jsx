import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const Terminal = () => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const [commandHistory, setCommandHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isTyping, setIsTyping] = useState(false);

    const inputRef = useRef(null);
    const endRef = useRef(null);

    useEffect(() => {
        // Initial welcome message
        const welcome = {
            command: 'help',
            output: 'Welcome to the interactive portfolio. Type "help" to see available commands.',
            type: 'text'
        };
        setHistory([welcome]);
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, isTyping]);

    const handleKeyDown = async (e) => {
        if (e.key === 'Enter') {
            if (!input.trim()) return;

            const newCommand = input.trim();
            setCommandHistory(prev => [...prev, newCommand]);
            setHistoryIndex(-1);
            setInput('');
            setIsTyping(true);

            // Add command line to history immediately
            const processingEntry = { command: newCommand, output: '', type: 'processing' };
            setHistory(prev => [...prev, processingEntry]);

            try {
                if (newCommand.toLowerCase() === 'clear') {
                    setHistory([]);
                    setIsTyping(false);
                    return;
                }

                const response = await axios.post('/api/execute', { command: newCommand });
                const { output, type, text } = response.data;

                // Simulate typing delay for output
                // Check if it's a link type (download resume)
                if (type === 'link') {
                    // Creating a temporary link to download/open the file
                    const link = document.createElement('a');
                    link.href = output;
                    link.target = '_blank';
                    link.download = 'resume.pdf'; // Optional: force download naming
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);

                    setHistory(prev => {
                        const newHist = [...prev];
                        newHist[newHist.length - 1] = { command: newCommand, output: text || 'Opening...', type: 'text' };
                        return newHist;
                    });
                } else {
                    setHistory(prev => {
                        const newHist = [...prev];
                        newHist[newHist.length - 1] = { command: newCommand, output: output, type: type || 'text' };
                        return newHist;
                    });
                }

            } catch (error) {
                setHistory(prev => {
                    const newHist = [...prev];
                    newHist[newHist.length - 1] = { command: newCommand, output: `Error: ${error.message}`, type: 'error' };
                    return newHist;
                });
            } finally {
                setIsTyping(false);
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
                setHistoryIndex(newIndex);
                setInput(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex !== -1) {
                const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
                if (historyIndex === commandHistory.length - 1) {
                    setHistoryIndex(-1);
                    setInput('');
                } else {
                    setHistoryIndex(newIndex);
                    setInput(commandHistory[newIndex]);
                }
            }
        }
    };

    const handleClick = () => {
        inputRef.current?.focus();
    };

    return (
        <div className="min-h-screen p-4 flex flex-col pt-10" onClick={handleClick}>
            <div className="flex-1 max-w-4xl mx-auto w-full">
                {history.map((entry, index) => (
                    <div key={index} className="mb-4 break-words">
                        <div className="flex items-center text-terminal-green mb-1">
                            <span className="mr-2">bipul@portfolio:~$</span>
                            <span className="text-white">{entry.command}</span>
                        </div>
                        {entry.type === 'processing' ? (
                            <div className="text-terminal-text ml-4 animate-pulse">Processing...</div>
                        ) : (
                            <div className={`ml-4 whitespace-pre-wrap ${entry.type === 'error' ? 'text-red-500' : 'text-terminal-text'}`}>
                                {entry.output}
                            </div>
                        )}
                    </div>
                ))}

                <div className="flex items-center text-terminal-green">
                    <span className="mr-2">bipul@portfolio:~$</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="bg-transparent border-none outline-none text-white flex-1 caret-white"
                        autoFocus
                        spellCheck="false"
                        autoComplete="off"
                    />
                </div>
                <div ref={endRef} />
            </div>
        </div>
    );
};

export default Terminal;
