import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, ChevronDown, ExternalLink, Mail, Github, Linkedin, FolderOpen, Download } from 'lucide-react';

const ROLES = [
  "CYBERSECURITY ANALYST",
  "PENETRATION TESTER",
  "BLUE TEAM DEFENDER",
  "SOC ANALYST",
  "SECURITY TOOL DEVELOPER",
];

const GITHUB_URL  = "https://github.com/Purushlee";
const LINKEDIN_URL = "https://www.linkedin.com/in/purushothamans05/";
const EMAIL       = "purushothamanspanimalar@gmail.com";

interface HeroProps {
  onHireClick: () => void;
}

export function Hero({ onHireClick }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 45 : 90;

    const t = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2200);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((p) => (p + 1) % ROLES.length);
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + (isDeleting ? -1 : 1)));
      }
    }, speed);

    return () => clearTimeout(t);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT — Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/40 bg-primary/5 rounded text-xs font-mono text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            [SYSTEM ONLINE] &nbsp;|&nbsp; SECURITY CLEARANCE: ACTIVE
          </div>

          {/* Name with glitch */}
          <div>
            <p className="font-mono text-muted-foreground text-lg mb-1 tracking-widest">INITIALIZING PORTFOLIO...</p>
            <h1 className="text-5xl md:text-7xl font-bold font-mono tracking-tighter">
              <span className="glitch-text text-foreground" data-text="PURUSHOTHAMAN S">
                PURUSHOTHAMAN S
              </span>
            </h1>
          </div>

          {/* Typewriter role */}
          <div className="h-8 md:h-10 font-mono text-xl md:text-2xl text-secondary font-semibold">
            {'>'}&nbsp;{displayText}
            <span className="blinking-cursor" />
          </div>

          {/* Terminal status panel */}
          <div className="bg-black/70 border border-primary/20 rounded-md p-4 font-mono text-sm space-y-2 max-w-md shadow-[0_0_24px_rgba(0,255,65,0.07)]">
            <div className="flex items-center gap-2 border-b border-primary/20 pb-2 mb-3 text-muted-foreground text-xs">
              <Terminal size={12} className="text-primary" />
              <span>root@purushothaman:~$ whoami</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">DOMAIN:</span>
              <span className="text-primary">CYBERSECURITY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">LOCATION:</span>
              <span className="text-foreground">Chennai, TamilNadu</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">SPECIALIZATION:</span>
              <span className="text-secondary">VAPT · SOC · AI SECURITY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">STATUS:</span>
              <span className="text-primary animate-pulse font-semibold">AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-black font-mono font-bold text-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,255,65,0.35)] hover:shadow-[0_0_35px_rgba(0,255,65,0.6)]"
            >
              <FolderOpen size={15} />
              VIEW PROJECTS
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-foreground/40 text-foreground font-mono font-bold text-sm hover:border-primary hover:text-primary transition-all"
            >
              <Github size={15} />
              GITHUB
              <ExternalLink size={11} className="opacity-50" />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-secondary/40 text-secondary font-mono font-bold text-sm hover:border-secondary hover:bg-secondary/10 transition-all"
            >
              <Linkedin size={15} />
              LINKEDIN
              <ExternalLink size={11} className="opacity-50" />
            </a>

            <a
              href={`mailto:${EMAIL}?subject=Portfolio%20Contact`}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary/30 text-primary font-mono font-bold text-sm hover:border-primary hover:bg-primary/10 transition-all"
            >
              <Mail size={15} />
              MAIL ME
            </a>

            <a
              href="/resume.pdf"
              download="Purushothaman_S_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-muted-foreground/30 text-muted-foreground font-mono font-bold text-sm hover:border-primary hover:text-primary transition-all"
            >
              <Download size={15} />
              RESUME
            </a>
          </div>

          {/* Terminal-style contact lines */}
          <div className="space-y-2 font-mono text-xs text-muted-foreground pt-3 border-t border-primary/10">
            <a href={`mailto:${EMAIL}`} className="block hover:text-primary transition-colors">
              <span className="text-primary mr-2">$</span>ssh {EMAIL}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-primary transition-colors">
              <span className="text-primary mr-2">$</span>git clone github.com/Purushlee
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-secondary transition-colors">
              <span className="text-secondary mr-2">$</span>connect --linkedin purushothamans05
            </a>
          </div>
        </motion.div>

        {/* RIGHT — Decorative Shield */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden lg:flex justify-center relative"
        >
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_12s_linear_infinite]" />
            <div className="absolute inset-4 border border-secondary/30 rounded-full animate-[spin_18s_linear_infinite_reverse]" />
            <div className="absolute inset-8 border border-destructive/15 rounded-full animate-[spin_25s_linear_infinite]" />

            {/* Scanning arc */}
            <div className="absolute inset-0 rounded-full animate-[spin_4s_linear_infinite] overflow-hidden">
              <div className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>

            <div className="bg-black/80 p-8 rounded-full border border-primary/50 shadow-[0_0_60px_rgba(0,255,65,0.2)]">
              <Shield className="w-24 h-24 text-primary" strokeWidth={1} />
            </div>

            {/* Badge tags */}
            <div className="absolute top-2 right-2 bg-black border border-primary px-2 py-1 text-xs font-mono text-primary">
              v2.0.26
            </div>
            <div className="absolute bottom-4 left-0 bg-black/80 border border-secondary/40 px-2 py-1 text-xs font-mono text-secondary">
              SEC+ CERTIFIED
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-primary/40" />
      </div>
    </section>
  );
}
