import React from 'react';
import { motion } from 'framer-motion';

const EXP = [
  {
    company: "Institute of Robotics & AI Research Foundation",
    role: "Blue Team Intern",
    date: "May 2026 – Present",
    status: "ACTIVE",
    bullets: [
      "Monitored security events and analyzed system logs to identify suspicious activities",
      "Conducting vulnerability assessments and implementing system hardening measures",
      "Supporting threat detection, incident response, and infrastructure security in Linux environments"
    ]
  },
  {
    company: "Dream CADD Institute",
    role: "IT Staff",
    date: "May 2026 – Present",
    status: "ACTIVE",
    bullets: [
      "Managed technical support and maintained IT infrastructure",
      "Delivered training on software applications and IT fundamentals",
      "Supported day-to-day IT operations including maintenance and user support"
    ]
  },
  {
    company: "Mindenious Technologies",
    role: "Cybersecurity Intern",
    date: "April 2025 – May 2025",
    status: "COMPLETED",
    bullets: [
      "Learned Linux system administration fundamentals and command-line operations",
      "Practiced user management, file permissions, and basic system configuration",
      "Assisted in system log monitoring and Linux security tasks",
      "Gained hands-on experience in Linux administration and cybersecurity fundamentals"
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" aria-label="Work Experience" className="py-20 relative z-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-mono font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">04.</span> 
            <span className="text-foreground">EVENT_LOGS</span>
            <div className="h-px bg-primary/20 flex-grow ml-4"></div>
          </h2>

          <div className="bg-card border border-primary/20 rounded-md p-6 font-mono text-sm relative overflow-hidden">
            {/* Faint grid background inside log */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            <div className="space-y-12 relative z-10">
              {EXP.map((job, i) => (
                <div key={i} className="relative pl-6 md:pl-0 border-l border-primary/30 md:border-l-0">
                  
                  {/* Mobile timeline dot */}
                  <div className="md:hidden absolute -left-1.5 top-2 w-3 h-3 bg-black border border-primary rounded-full"></div>

                  <div className="md:grid md:grid-cols-[200px_1fr] gap-8">
                    <div className="mb-2 md:mb-0 md:text-right border-b border-primary/20 md:border-b-0 pb-2 md:pb-0 md:border-r md:border-primary/30 md:pr-8 relative">
                      {/* Desktop timeline dot */}
                      <div className="hidden md:block absolute -right-1.5 top-2 w-3 h-3 bg-black border border-primary rounded-full"></div>
                      
                      <div className="text-muted-foreground text-xs">{job.date}</div>
                      <div className={`text-[10px] inline-block mt-2 px-1 border ${
                        job.status === 'ACTIVE' 
                          ? 'border-secondary text-secondary bg-secondary/10 animate-pulse' 
                          : 'border-muted text-muted-foreground'
                      }`}>
                        [{job.status}]
                      </div>
                    </div>

                    <div>
                      <h3 className="text-primary font-bold text-lg mb-1">{job.role}</h3>
                      <div className="text-foreground/80 mb-4 font-bold">{job.company}</div>
                      <ul className="space-y-2">
                        {job.bullets.map((bullet, j) => (
                          <li key={j} className="flex gap-2 text-muted-foreground">
                            <span className="text-primary/50 shrink-0">~</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
