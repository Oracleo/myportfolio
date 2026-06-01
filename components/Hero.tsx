'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = '> Cybersecurity Professional | M.Tech Information Security';
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-radial from-green-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="text-center relative z-10 max-w-4xl">
        {/* Profile Image */}
        <div className="mb-8 relative inline-block">
          <div className="w-32 h-32 rounded-full border-2 border-green-400 p-1 glow-border">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-green-400/20 to-cyan-400/20 flex items-center justify-center">
              <span className="text-6xl">🛡️</span>
            </div>
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-cyan-400 opacity-0 animate-pulse" />
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-mono font-bold text-white mb-4">
          Niladri Biswas
        </h1>

        {/* Terminal-like typing effect */}
        <div className="text-lg md:text-xl font-mono text-green-400 mb-8 min-h-8">
          {displayText}
          <span className={`ml-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>_</span>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
          Aspiring Cyber Security professional passionate about threat detection, security analysis, and SOC operations. Currently pursuing M.Tech in Information Security with hands-on experience in network security, malware analysis, and web application security.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold font-mono rounded hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300 transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-green-400 text-green-400 font-bold font-mono rounded hover:bg-green-400 hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center animate-bounce">
          <ChevronDown className="w-8 h-8 text-green-400" />
        </div>
      </div>

      <style jsx>{`
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(74, 222, 128, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(34, 211, 238, 0.5);
          }
        }
        .glow-border {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
