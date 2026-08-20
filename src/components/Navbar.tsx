import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { HireModal } from '@/components/HireModal';

const GITHUB_URL   = "https://github.com/Purushlee";
const LINKEDIN_URL = "https://www.linkedin.com/in/purushothamans05/";
const EMAIL        = "purushothamanspanimalar@gmail.com";

const TABS = [
  { id: 'hero',          label: '~/home' },
  { id: 'profile',       label: '~/about' },
  { id: 'skills',        label: '~/skills' },
  { id: 'experience',    label: '~/experience' },
  { id: 'projects',      label: '~/projects' },
  { id: 'certifications',label: '~/certs' },
  { id: 'misc',          label: '~/achievements' },
  { id: 'contact',       label: '~/contact' },
];

interface NavbarProps {
  onHireClick: () => void;
}

export function Navbar({ onHireClick }: NavbarProps) {
  const [activeTab, setActiveTab] = useState('hero');
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollPos = window.scrollY + 120;
      for (let i = TABS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TABS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(TABS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/85 backdrop-blur-md border-b border-primary/20 shadow-[0_4px_30px_rgba(0,255,65,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-6">

          {/* Brand */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-mono font-bold text-base shrink-0 hover:opacity-80 transition-opacity"
          >
            <span className="text-secondary">root</span>
            <span className="text-muted-foreground">@</span>
            <span className="text-foreground">purushothaman</span>
            <span className="text-primary">:~$</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 font-mono text-xs overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                className={`relative px-2 py-1.5 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 border border-primary/30 bg-primary/5 rounded-sm"
                  />
                )}
                <span className="relative">{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Desktop social icons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="p-1.5 text-muted-foreground hover:text-secondary transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${EMAIL}?subject=Portfolio%20Contact`}
              title="Email"
              className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={16} />
            </a>
            <button
              onClick={onHireClick}
              className="ml-2 px-3 py-1.5 bg-primary text-black font-mono text-xs font-bold hover:bg-primary/90 transition-all shadow-[0_0_12px_rgba(0,255,65,0.25)]"
            >
              HIRE ME
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black/95 border-b border-primary/20 backdrop-blur-md"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1 font-mono text-sm">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollTo(tab.id)}
                  className={`text-left px-3 py-2.5 rounded transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary bg-primary/5 border border-primary/20'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {activeTab === tab.id && <span className="mr-2 text-primary">{'>'}</span>}
                  {tab.label}
                </button>
              ))}
              <div className="flex items-center gap-4 px-3 pt-4 border-t border-primary/10 mt-2">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs">
                  <Github size={13} /> GitHub <ExternalLink size={10} />
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-secondary text-xs">
                  <Linkedin size={13} /> LinkedIn <ExternalLink size={10} />
                </a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-1 text-muted-foreground hover:text-primary text-xs">
                  <Mail size={13} /> Email
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
