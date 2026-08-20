import React from 'react';
import { Terminal, Github, Linkedin, Mail, ExternalLink, Download } from 'lucide-react';

const GITHUB_URL   = "https://github.com/Purushlee";
const LINKEDIN_URL = "https://www.linkedin.com/in/purushothamans05/";
const EMAIL        = "purushothamanspanimalar@gmail.com";

interface FooterProps {
  onHireClick: () => void;
}

export function Footer({ onHireClick }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-primary/30 bg-black/95 mt-20">

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-20 border-b border-primary/10">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <p className="font-mono text-primary text-sm tracking-widest mb-2">09. CONNECT</p>
            <h2 className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-4">
              LET'S <span className="text-primary">CONNECT</span>
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Interested in discussing cybersecurity, VAPT, SOC operations, security engineering,
              collaboration, or new opportunities? My inbox is always open.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            <a
              href={`mailto:${EMAIL}?subject=Portfolio%20Contact`}
              className="group flex flex-col items-center gap-3 p-6 border border-primary/20 bg-primary/5 rounded-md hover:border-primary hover:bg-primary/10 transition-all hover:shadow-[0_0_20px_rgba(0,255,65,0.15)]"
            >
              <div className="w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-mono text-xs text-muted-foreground mb-1">EMAIL</p>
                <p className="font-mono text-sm text-foreground break-all">{EMAIL}</p>
              </div>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 border border-foreground/10 bg-foreground/5 rounded-md hover:border-foreground/40 hover:bg-foreground/10 transition-all"
            >
              <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center group-hover:border-foreground/50 group-hover:bg-foreground/10 transition-all">
                <Github className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-center">
                <p className="font-mono text-xs text-muted-foreground mb-1 flex items-center justify-center gap-1">
                  GITHUB <ExternalLink size={10} />
                </p>
                <p className="font-mono text-sm text-foreground">Purushlee</p>
              </div>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 border border-secondary/20 bg-secondary/5 rounded-md hover:border-secondary hover:bg-secondary/10 transition-all"
            >
              <div className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center group-hover:border-secondary group-hover:bg-secondary/10 transition-all">
                <Linkedin className="w-5 h-5 text-secondary" />
              </div>
              <div className="text-center">
                <p className="font-mono text-xs text-muted-foreground mb-1 flex items-center justify-center gap-1">
                  LINKEDIN <ExternalLink size={10} />
                </p>
                <p className="font-mono text-sm text-foreground">Purushothaman S</p>
              </div>
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={onHireClick}
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-black font-mono font-bold text-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_40px_rgba(0,255,65,0.5)]"
            >
              <Mail size={16} />
              SEND ME AN EMAIL
            </button>
            <a
              href="/resume.pdf"
              download="Purushothaman_S_Resume.pdf"
              className="inline-flex items-center gap-2 px-8 py-3 border border-primary/40 text-primary font-mono font-bold text-sm hover:border-primary hover:bg-primary/10 transition-all"
            >
              <Download size={16} />
              DOWNLOAD RESUME
            </a>
          </div>
        </div>
      </section>

      {/* === FOOTER BAR === */}
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Terminal tag */}
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Terminal size={12} className="text-primary" />
              <span className="text-primary">root@purushothaman:~$</span>
              <span>exit</span>
              <span className="blinking-cursor ml-1"></span>
            </div>

            {/* Copyright */}
            <div className="font-mono text-xs text-muted-foreground text-center">
              <span className="text-primary">[SYSTEM SECURE]</span>
              {' '}|{' '}
              <span>© 2026 Purushothaman S</span>
              {' '}|{' '}
              <span className="text-muted-foreground/60">Cybersecurity · VAPT · SOC · Security Engineering</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 font-mono text-xs">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={13} /> GitHub
              </a>
              <span className="text-primary/30">|</span>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-muted-foreground hover:text-secondary transition-colors"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
              <span className="text-primary/30">|</span>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={13} /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
