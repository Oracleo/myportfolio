'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky
          ? 'bg-black/80 backdrop-blur-md border-b border-green-500/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-sm">NB</span>
          </div>
          <span className="font-mono text-white font-bold">Niladri Biswas</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm"
          >
            About
          </a>
          <a
            href="#projects"
            className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm"
          >
            Contact
          </a>
          <a
            href="https://github.com/niladri-biswas"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 rounded font-mono text-sm font-bold"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
