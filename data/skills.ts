export interface Skill {
  category: string;
  skills: string[];
}

export const skills: Skill[] = [
  {
    category: "Security Tools",
    skills: ["Wireshark", "Burp Suite", "Metasploit", "Nmap", "Ghidra", "IDA Pro", "Snort", "Suricata"],
  },
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "Java", "C", "Bash", "PowerShell", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["Node.js", "Express", "React", "Next.js", "Django", "Flask", "FastAPI"],
  },
  {
    category: "Security Domains",
    skills: ["Network Security", "Web Security", "Cryptography", "Malware Analysis", "Threat Detection", "Incident Response", "SOC Operations", "Penetration Testing"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "Linux", "Git", "CI/CD", "Terraform"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Elasticsearch", "Redis"],
  },
];
