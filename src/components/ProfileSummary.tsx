import React from 'react';
import { motion } from 'framer-motion';

export function ProfileSummary() {
  return (
    <section id="profile" aria-label="About Purushothaman S" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-mono font-bold mb-8 flex items-center gap-3">
            <span className="text-primary">01.</span> 
            <span className="text-foreground">WHOAMI</span>
            <div className="h-px bg-primary/20 flex-grow ml-4"></div>
          </h2>

          <div className="bg-card border border-primary/30 rounded-md overflow-hidden shadow-[0_5px_30px_rgba(0,255,65,0.05)]">
            <div className="bg-black border-b border-primary/30 px-4 py-2 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-primary/80"></div>
              <span className="ml-4 font-mono text-xs text-muted-foreground">bash - root@kali:~</span>
            </div>
            
            <div className="p-6 font-mono text-sm md:text-base leading-relaxed space-y-4">
              <p>
                <span className="text-primary mr-2">{'>'}</span>
                <span className="text-foreground">cat profile.txt</span>
              </p>
              <div className="text-primary/90 pl-4 border-l-2 border-primary/20 space-y-4">
                <p>
                  Cybersecurity enthusiast and IT student with CompTIA Security+ and Certified Penetration Tester certifications.
                </p>
                <p>
                  Hands-on with vulnerability assessment, penetration testing, web application security, and SIEM-based log analysis.
                </p>
                <p className="text-muted-foreground">
                  <span className="text-secondary mr-2">Tools:</span>
                  Nmap, Nessus, Burp Suite, Wireshark, Splunk, Kali Linux, Python.
                </p>
              </div>
              <p className="animate-pulse text-primary pt-2">_</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
