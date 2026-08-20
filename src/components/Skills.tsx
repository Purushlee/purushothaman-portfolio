import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, Terminal, Network, Code2, Database } from 'lucide-react';

const OFFENSIVE_SKILLS = [
  "Vulnerability Assessment",
  "Web Application Penetration Testing",
  "OWASP Top 10",
  "Security Testing",
  "Vulnerability Management",
  "Privilege Escalation"
];

const DEFENSIVE_SKILLS = [
  "SOC Monitoring",
  "SIEM-Based Log Analysis",
  "Threat Detection",
  "Security Monitoring",
  "Active Directory"
];

const CATEGORIES = [
  {
    title: "Networking",
    icon: <Network className="w-5 h-5 text-secondary" />,
    items: ["TCP/IP", "DNS", "DHCP", "Subnetting", "OSI Model", "CCNA Fundamentals"]
  },
  {
    title: "Programming",
    icon: <Code2 className="w-5 h-5 text-secondary" />,
    items: ["Python", "Java"]
  },
  {
    title: "Operating Systems",
    icon: <Terminal className="w-5 h-5 text-secondary" />,
    items: ["Kali Linux", "Ubuntu", "Red Hat RHEL", "CentOS", "Windows"]
  }
];

const TOOLS = [
  { name: "Nmap", type: "red" },
  { name: "Nessus", type: "red" },
  { name: "OpenVAS", type: "red" },
  { name: "Burp Suite", type: "red" },
  { name: "Wireshark", type: "blue" },
  { name: "Splunk", type: "blue" },
  { name: "Metasploit", type: "red" },
  { name: "Shodan", type: "red" },
  { name: "SQLMap", type: "red" },
  { name: "Hydra", type: "red" },
  { name: "Nikto", type: "red" },
  { name: "MongoDB Atlas", type: "neutral" },
  { name: "Postman", type: "neutral" },
  { name: "Cisco Packet Tracer", type: "blue" },
  { name: "Docker", type: "neutral" },
  { name: "Git & GitHub", type: "neutral" },
  { name: "MySQL", type: "neutral" }
];

export function Skills() {
  return (
    <section id="skills" aria-label="Technical Skills" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-mono font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">02.</span> 
            <span className="text-foreground">ARSENAL</span>
            <div className="h-px bg-primary/20 flex-grow ml-4"></div>
          </h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Red Team */}
            <div className="bg-card/80 border border-destructive/30 rounded-lg p-6 hover:border-destructive/60 transition-colors shadow-[0_0_15px_rgba(255,59,59,0.05)]">
              <div className="flex items-center gap-3 mb-6 border-b border-destructive/20 pb-4">
                <ShieldAlert className="w-8 h-8 text-destructive" />
                <div>
                  <h3 className="font-mono text-xl text-destructive font-bold">OFFENSIVE SECURITY</h3>
                  <p className="text-xs font-mono text-muted-foreground">[RED TEAM OPERATIONS]</p>
                </div>
              </div>
              <ul className="space-y-3">
                {OFFENSIVE_SKILLS.map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 font-mono text-sm text-foreground/80"
                  >
                    <span className="text-destructive mt-0.5">{'->'}</span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Blue Team */}
            <div className="bg-card/80 border border-secondary/30 rounded-lg p-6 hover:border-secondary/60 transition-colors shadow-[0_0_15px_rgba(0,180,216,0.05)]">
              <div className="flex items-center gap-3 mb-6 border-b border-secondary/20 pb-4">
                <ShieldCheck className="w-8 h-8 text-secondary" />
                <div>
                  <h3 className="font-mono text-xl text-secondary font-bold">DEFENSIVE SECURITY</h3>
                  <p className="text-xs font-mono text-muted-foreground">[BLUE TEAM OPERATIONS]</p>
                </div>
              </div>
              <ul className="space-y-3">
                {DEFENSIVE_SKILLS.map((skill, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 font-mono text-sm text-foreground/80"
                  >
                    <span className="text-secondary mt-0.5">{'->'}</span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Categories */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="bg-card/50 border border-primary/20 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4 text-primary">
                  {cat.icon}
                  <h4 className="font-mono font-bold">{cat.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item, j) => (
                    <span key={j} className="text-xs font-mono px-2 py-1 bg-black border border-primary/30 rounded text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools & Tech */}
          <div>
            <h4 className="font-mono text-sm text-muted-foreground mb-4">{'// Tools & Technologies'}</h4>
            <div className="flex flex-wrap gap-3">
              {TOOLS.map((tool, i) => {
                let colors = "border-primary/30 text-primary bg-primary/5 hover:bg-primary/20 hover:border-primary";
                if (tool.type === 'red') colors = "border-destructive/30 text-destructive bg-destructive/5 hover:bg-destructive/20 hover:border-destructive shadow-[0_0_10px_rgba(255,59,59,0.1)]";
                if (tool.type === 'blue') colors = "border-secondary/30 text-secondary bg-secondary/5 hover:bg-secondary/20 hover:border-secondary shadow-[0_0_10px_rgba(0,180,216,0.1)]";
                
                return (
                  <motion.span 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`font-mono text-xs px-3 py-1.5 border rounded-full cursor-default transition-all duration-300 ${colors}`}
                  >
                    {tool.name}
                  </motion.span>
                )
              })}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
