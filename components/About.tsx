'use client';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-black/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-4">
          <span className="text-green-400">&lt;</span>About Me
          <span className="text-green-400">&gt;</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mb-12" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left side - Bio */}
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm a dedicated cybersecurity enthusiast pursuing my M.Tech in Information Security. With a strong foundation in security principles and hands-on experience in threat detection and analysis, I'm actively seeking challenging internship opportunities in SOC operations and security research.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              My journey in cybersecurity involves continuous learning and practical application of security concepts. I have developed expertise in network security, web application security, and threat intelligence analysis.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm particularly interested in security analysis, threat detection, incident response, and SOC operations. I believe in protecting systems and data from cyber threats through proactive security measures and thorough analysis.
            </p>
          </div>

          {/* Right side - Highlights */}
          <div className="space-y-6">
            <div className="p-6 border border-green-400/30 rounded-lg hover:border-green-400/60 transition-all duration-300 group cursor-pointer">
              <div className="text-green-400 font-mono font-bold mb-2">Education</div>
              <div className="text-white font-bold mb-1">M.Tech in Information Security</div>
              <div className="text-gray-400 text-sm">Currently Pursuing</div>
            </div>

            <div className="p-6 border border-cyan-400/30 rounded-lg hover:border-cyan-400/60 transition-all duration-300 group cursor-pointer">
              <div className="text-cyan-400 font-mono font-bold mb-2">Expertise</div>
              <div className="text-white font-bold mb-1">Network & Web Security</div>
              <div className="text-gray-400 text-sm">Threat Detection & Analysis</div>
            </div>

            <div className="p-6 border border-green-400/30 rounded-lg hover:border-green-400/60 transition-all duration-300 group cursor-pointer">
              <div className="text-green-400 font-mono font-bold mb-2">Focus Areas</div>
              <div className="text-white font-bold mb-1">SOC Operations</div>
              <div className="text-gray-400 text-sm">Incident Response & Automation</div>
            </div>

            <div className="p-6 border border-cyan-400/30 rounded-lg hover:border-cyan-400/60 transition-all duration-300 group cursor-pointer">
              <div className="text-cyan-400 font-mono font-bold mb-2">Seeking</div>
              <div className="text-white font-bold mb-1">Cybersecurity Internship</div>
              <div className="text-gray-400 text-sm">Real-world security experience</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16">
          <div className="text-center p-6 border border-green-400/20 rounded-lg">
            <div className="text-3xl font-bold text-green-400 mb-2">6+</div>
            <div className="text-gray-300">Projects Completed</div>
          </div>
          <div className="text-center p-6 border border-cyan-400/20 rounded-lg">
            <div className="text-3xl font-bold text-cyan-400 mb-2">15+</div>
            <div className="text-gray-300">Tech Skills</div>
          </div>
          <div className="text-center p-6 border border-green-400/20 rounded-lg">
            <div className="text-3xl font-bold text-green-400 mb-2">Continuous</div>
            <div className="text-gray-300">Learning</div>
          </div>
        </div>
      </div>
    </section>
  );
}
