'use client';

import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-black/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-4">
          <span className="text-green-400">&lt;</span>Skills
          <span className="text-green-400">&gt;</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="p-6 border border-green-400/20 rounded-lg hover:border-green-400/60 transition-all duration-300 group hover:bg-green-400/5"
            >
              <h3 className="text-lg font-mono font-bold text-green-400 mb-4 group-hover:text-cyan-400 transition-colors">
                {skillGroup.category}
              </h3>
              <div className="space-y-3">
                {skillGroup.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:bg-green-400 transition-colors" />
                    <span className="text-gray-300 text-sm group-hover:text-gray-100 transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency chart */}
        <div className="mt-16 p-8 border border-green-400/20 rounded-lg">
          <h3 className="text-xl font-mono font-bold text-green-400 mb-8">Proficiency Levels</h3>
          <div className="space-y-6">
            {[
              { label: 'Cybersecurity & Threat Analysis', level: 85 },
              { label: 'Network & Web Security', level: 80 },
              { label: 'Python Programming', level: 90 },
              { label: 'Security Tools & Frameworks', level: 80 },
              { label: 'Incident Response', level: 75 },
              { label: 'JavaScript/React', level: 85 },
            ].map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 font-mono">{skill.label}</span>
                  <span className="text-green-400 font-bold">{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
