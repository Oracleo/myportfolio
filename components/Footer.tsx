'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-green-400/20 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm">NB</span>
              </div>
              <span className="font-mono text-white font-bold">Niladri Biswas</span>
            </div>
            <p className="text-gray-400 text-sm font-mono">
              Cybersecurity Professional | M.Tech Information Security
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-green-400 font-mono font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm font-mono">
              <li>
                <a href="#about" className="hover:text-green-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-green-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-green-400 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-cyan-400 font-mono font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400 text-sm font-mono">
              <li>
                <a
                  href="https://github.com/niladri-biswas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/niladri-biswas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:niladri.biswas@example.com" className="hover:text-cyan-400 transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-green-400/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-mono">
            <p>
              © {currentYear} Niladri Biswas. All rights reserved. Designed with{' '}
              <span className="text-green-400">✓</span> by myself.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-green-400 transition-colors">
                Privacy
              </a>
              <span className="text-gray-700">|</span>
              <a href="#" className="hover:text-green-400 transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
