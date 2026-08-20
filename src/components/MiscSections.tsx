import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, GraduationCap, Users, Award } from 'lucide-react';

const ACHIEVEMENTS = [
  { place: "2nd", title: "Ideathon @ Panimalar Engineering College", icon: <Medal className="text-slate-300 w-6 h-6" /> },
  { place: "4th", title: "Hackathon @ SRM Institute, Kattankulathur", sub: "AI-powered Network Troubleshooting System", icon: <Award className="text-secondary w-6 h-6" /> },
  { place: "3rd", title: "Hackathon @ Prathyusha Engineering College, Thiruvallur", sub: "Local LLM-based Port Scan Report Generator", icon: <Medal className="text-orange-400 w-6 h-6" /> },
  { place: "3rd", title: "Hackathon @ KPR Institute of Engineering, Coimbatore", sub: "AI-driven Web Security Scanning & Reporting Platform", icon: <Medal className="text-orange-400 w-6 h-6" /> }
];

export function MiscSections() {
  return (
    <section id="misc" className="py-20 relative z-10 border-t border-primary/10">
      <div className="container mx-auto px-4">
        
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-2xl font-mono font-bold mb-8 flex items-center gap-3">
              <span className="text-primary">06.</span> 
              <span className="text-foreground">PWNS & BOUNTIES</span>
            </h2>
            
            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, i) => (
                <div key={i} className="bg-card/50 border border-primary/20 p-4 rounded-md flex items-start gap-4 hover:border-primary/50 transition-colors">
                  <div className="pt-1">
                    {ach.icon ? ach.icon : <Trophy className="text-yellow-500 w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-foreground">
                      <span className="text-primary font-mono mr-2">[{ach.place} Place]</span>
                      {ach.title}
                    </h4>
                    {ach.sub && <p className="text-sm text-muted-foreground mt-1">{ach.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-2xl font-mono font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">07.</span> 
                <span className="text-foreground">BASE_KNOWLEDGE</span>
              </h2>
              
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/30 before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-black text-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,255,65,0.2)] z-10">
                    <GraduationCap size={18} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-primary/20 p-4 rounded hover:border-primary/50">
                    <div className="font-mono text-xs text-primary mb-1">Graduating 2027</div>
                    <h4 className="font-bold">B.Tech Information Technology</h4>
                    <div className="text-sm text-muted-foreground">Panimalar Engineering College, Chennai</div>
                    <div className="text-xs font-mono mt-2 bg-primary/10 text-primary w-max px-2 py-0.5 rounded border border-primary/20">CGPA: 7.87/10</div>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-muted bg-black text-muted-foreground shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <GraduationCap size={18} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-primary/10 p-4 rounded opacity-70">
                    <div className="font-mono text-xs text-muted-foreground mb-1">Completed: 2023</div>
                    <h4 className="font-bold text-foreground/80">Class XII</h4>
                    <div className="text-sm text-muted-foreground">Sethu Bhaskara Matriculation Higher Secondary School</div>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-muted bg-black text-muted-foreground shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <GraduationCap size={18} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-primary/10 p-4 rounded opacity-70">
                    <div className="font-mono text-xs text-muted-foreground mb-1">Completed: 2021</div>
                    <h4 className="font-bold text-foreground/80">Class X (SSLC)</h4>
                    <div className="text-sm text-muted-foreground">Sethu Bhaskara Matriculation Higher Secondary School</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Leadership */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-2xl font-mono font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">08.</span> 
                <span className="text-foreground">PRIVILEGES</span>
              </h2>
              
              <div className="bg-card border border-primary/20 p-6 rounded-md">
                <div className="flex items-center gap-3 mb-6 border-b border-primary/20 pb-4">
                  <Users className="text-primary" />
                  <h3 className="font-mono text-lg font-bold">LEADERSHIP & ACTIVITIES</h3>
                </div>
                <ul className="space-y-3 font-mono text-sm text-muted-foreground">
                  <li className="flex gap-3 items-start"><span className="text-secondary mt-0.5">sudo</span> <span>Secretary — Cybersecurity Club, Panimalar Engineering College</span></li>
                  <li className="flex gap-3 items-start"><span className="text-secondary mt-0.5">sudo</span> <span>Secretary — Mathematics Club, Panimalar Engineering College</span></li>
                  <li className="flex gap-3 items-start"><span className="text-secondary mt-0.5">sudo</span> <span>Main Coordinator — ITEAC Club</span></li>
                  <li className="flex gap-3 items-start"><span className="text-secondary mt-0.5">sudo</span> <span>Placement Coordinator — IT Department, Panimalar Engineering College</span></li>
                  <li className="flex gap-3 items-start"><span className="text-primary mt-0.5">{'->'}</span> <span className="text-foreground/80">Led planning and execution of technical events, cybersecurity workshops, and student development programs</span></li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
