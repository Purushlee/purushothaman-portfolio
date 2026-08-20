import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, FolderGit2 } from 'lucide-react';

const PROJECTS = [
  {
    name: "./college-exam-portal.sh",
    date: "Nov 2025",
    tags: ["Linux Security", "System Hardening", "Vulnerability Assessment", "Web Application"],
    desc: [
      "Developed and deployed a web-based examination portal for managing online assessments",
      "Implemented Linux security administration and system hardening in Ubuntu environments",
      "Conducted vulnerability assessments and remediation to mitigate security weaknesses"
    ]
  },
  {
    name: "python3 web_sec_agent.py",
    date: "Feb 2026",
    tags: ["AI-Powered", "Security Analysis", "Automation", "Network Troubleshooting"],
    desc: [
      "Developed an AI-powered security analysis tool for web security assessment and vulnerability detection",
      "Identified security misconfigurations and network anomalies through automated analysis",
      "Generated AI-driven remediation recommendations and automated troubleshooting workflows"
    ]
  },
  {
    name: "./ztstack-infra-deploy",
    date: "May 2026",
    tags: ["RBAC", "Ubuntu Server", "Log Analysis", "Access Control", "Infrastructure"],
    desc: [
      "Built and managed Ubuntu-based server environments for secure deployment",
      "Implemented RBAC, user management, system hardening, and access control policies",
      "Monitored security events and performed log analysis to identify potential threats"
    ]
  }
];

export function Projects() {
  return (
    <section id="projects" aria-label="Cybersecurity Projects" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-mono font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">05.</span> 
            <span className="text-foreground">EXECUTABLES</span>
            <div className="h-px bg-primary/20 flex-grow ml-4"></div>
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-card border border-primary/20 hover:border-primary/60 rounded-md p-6 flex flex-col group transition-all shadow-[0_0_10px_rgba(0,255,65,0.02)] hover:shadow-[0_0_20px_rgba(0,255,65,0.1)]"
              >
                <div className="flex justify-between items-start mb-4">
                  <FolderGit2 className="text-primary/70 group-hover:text-primary transition-colors" size={32} />
                  <span className="font-mono text-xs text-muted-foreground">{project.date}</span>
                </div>
                
                <h3 className="font-mono font-bold text-lg text-foreground mb-4 group-hover:text-primary transition-colors">
                  <span className="text-secondary mr-2">$</span>
                  {project.name}
                </h3>

                <div className="mb-6 space-y-2 flex-grow">
                  {project.desc.map((line, j) => (
                    <p key={j} className="text-sm text-muted-foreground font-sans flex items-start gap-2">
                      <span className="text-primary/50 mt-1 text-[10px]">▶</span>
                      {line}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-primary/10">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="font-mono text-[10px] text-secondary bg-secondary/5 px-2 py-1 rounded border border-secondary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
