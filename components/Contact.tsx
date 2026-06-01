'use client';

import { useState } from 'react';
import { Mail, GitBranch, LinkIcon, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-4 text-center">
          <span className="text-cyan-400">&lt;</span>Get in Touch
          <span className="text-cyan-400">&gt;</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto mb-12" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-mono font-bold text-green-400 mb-8">
              Let's Connect
            </h3>

            {/* Email */}
            <a
              href="mailto:niladri.biswas@example.com"
              className="flex items-start gap-4 p-4 border border-green-400/20 rounded-lg hover:border-green-400/60 hover:bg-green-400/5 transition-all duration-300 group"
            >
              <Mail className="w-6 h-6 text-green-400 group-hover:text-cyan-400 transition-colors flex-shrink-0 mt-1" />
              <div>
                <div className="text-gray-400 text-sm font-mono">Email</div>
                <div className="text-white font-bold">niladri.biswas@example.com</div>
              </div>
            </a>

            <a
              href="https://github.com/niladri-biswas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-4 border border-cyan-400/20 rounded-lg hover:border-cyan-400/60 hover:bg-cyan-400/5 transition-all duration-300 group"
            >
              <GitBranch className="w-6 h-6 text-cyan-400 group-hover:text-green-400 transition-colors flex-shrink-0 mt-1" />
              <div>
                <div className="text-gray-400 text-sm font-mono">GitHub</div>
                <div className="text-white font-bold">@niladri-biswas</div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/niladri-biswas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-4 border border-green-400/20 rounded-lg hover:border-green-400/60 hover:bg-green-400/5 transition-all duration-300 group"
            >
              <LinkIcon className="w-6 h-6 text-green-400 group-hover:text-cyan-400 transition-colors flex-shrink-0 mt-1" />
              <div>
                <div className="text-gray-400 text-sm font-mono">LinkedIn</div>
                <div className="text-white font-bold">Niladri Biswas</div>
              </div>
            </a>

            {/* Additional Info */}
            <div className="p-4 border border-green-400/20 rounded-lg">
              <div className="text-gray-400 text-sm font-mono mb-2">Availability</div>
              <div className="text-white font-bold mb-2">Currently seeking internship opportunities</div>
              <div className="text-gray-400 text-sm">
                Open to opportunities in cybersecurity research, SOC operations, and threat analysis.
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded text-white placeholder-gray-500 font-mono text-sm focus:outline-none focus:border-green-400 transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded text-white placeholder-gray-500 font-mono text-sm focus:outline-none focus:border-green-400 transition-colors"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded text-white placeholder-gray-500 font-mono text-sm focus:outline-none focus:border-green-400 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full px-4 py-3 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold font-mono rounded hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Send Message
            </button>
            {submitted && (
              <div className="p-3 bg-green-400/20 border border-green-400 rounded text-green-400 text-center font-mono text-sm">
                ✓ Message sent successfully!
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
