export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Network Security Scanner",
    description: "Advanced Python-based tool for network vulnerability scanning and threat detection. Features include port scanning, service enumeration, and security analysis.",
    image: "/images/project1.png",
    technologies: ["Python", "Nmap", "Socket Programming", "Security Analysis"],
    github: "https://github.com/niladri-biswas/network-scanner",
    featured: true,
  },
  {
    id: 2,
    title: "SOC Monitoring Dashboard",
    description: "Real-time security operations dashboard for monitoring system logs, alerts, and incidents. Built with modern tech stack for efficient threat detection.",
    image: "/images/project2.png",
    technologies: ["React", "Node.js", "MongoDB", "WebSockets", "ELK Stack"],
    github: "https://github.com/niladri-biswas/soc-dashboard",
    live: "https://soc-dashboard-demo.com",
    featured: true,
  },
  {
    id: 3,
    title: "Cryptography Implementation",
    description: "Implementation of various cryptographic algorithms including RSA, AES, and SHA-256. Educational project demonstrating security principles.",
    image: "/images/project3.png",
    technologies: ["Python", "Cryptography", "Mathematics", "Security"],
    github: "https://github.com/niladri-biswas/crypto-impl",
    featured: true,
  },
  {
    id: 4,
    title: "Malware Analysis Lab",
    description: "Sandbox environment for safe malware analysis and reverse engineering. Automated analysis pipeline for threat intelligence.",
    image: "/images/project4.png",
    technologies: ["Python", "IDA Pro", "Wireshark", "Ghidra", "Docker"],
    github: "https://github.com/niladri-biswas/malware-lab",
    featured: false,
  },
  {
    id: 5,
    title: "Web Application Firewall",
    description: "Custom WAF implementation to protect web applications from common attacks like SQL injection, XSS, and CSRF.",
    image: "/images/project5.png",
    technologies: ["Node.js", "Express", "Security Middleware", "OWASP Top 10"],
    github: "https://github.com/niladri-biswas/custom-waf",
    featured: true,
  },
  {
    id: 6,
    title: "Threat Intelligence Parser",
    description: "Automated tool for parsing and analyzing threat feeds from multiple sources. Generates actionable intelligence reports.",
    image: "/images/project6.png",
    technologies: ["Python", "APIs", "Data Analysis", "Automation"],
    github: "https://github.com/niladri-biswas/threat-parser",
    featured: false,
  },
];
