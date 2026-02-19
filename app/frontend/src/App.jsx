import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './views/Hero';
import About from './views/About';
import Skills from './views/Skills';
import Projects from './views/Projects';
import Experience from './views/Experience';
import Contact from './views/Contact';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/portfolio')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch data", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-[#0b0c10] flex items-center justify-center text-terminal-green font-mono">Loading...</div>;
  }

  return (
    <div className="bg-[#0b0c10] min-h-screen text-terminal-text font-sans scroll-smooth">
      <Navbar />
      <main className="flex flex-col gap-16 px-4 md:px-12 pb-20 max-w-7xl mx-auto w-full">
        <Hero data={data} />
        <About data={data} />
        <Skills data={data?.skills} />
        <Projects data={data?.projects} />
        <Experience experience={data?.experience} education={data?.education} />
        <Contact social={data?.social} />
      </main>
    </div>
  );
}

export default App;
