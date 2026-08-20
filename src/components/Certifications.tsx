import React, { useRef, useState, useLayoutEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { LockKeyhole, BadgeCheck, Flame, Zap } from 'lucide-react';
import characterImg from '@/assets/character.png';

const CERTS = [
  {
    name: "CompTIA Security+",
    date: "Jun 2026",
    prominent: true,
    id: "COMPTIA-SEC-2026"
  },
  {
    name: "Certified Penetration Tester (CPT)",
    date: "Jan 2025",
    prominent: false,
    id: "CPT-CERT-2025"
  },
  {
    name: "Java Full Stack Developer",
    date: "Dec 2024",
    prominent: false,
    id: "JAVA-FSD-2024"
  },
  {
    name: "TCS iON — Information Security",
    date: "May 2025",
    prominent: false,
    id: "TCS-INFOSEC-2025"
  },
  {
    name: "Prompt Engineering",
    date: "Jun 2026",
    prominent: false,
    id: "PROMPT-ENG-2026"
  }
];

// Character sprite ~196x600 — keep aspect ratio consistent with CyberCompanion
const SPRITE_ASPECT = 196 / 600;
const CHAR_HEIGHT = 76;
const CHAR_WIDTH = CHAR_HEIGHT * SPRITE_ASPECT;

// Layout constants for the winding path, in SVG viewBox units.
// viewBox is VIEW_W wide; 1 viewBox unit == 1 real px vertically (we set svg height in px),
// horizontal position is scaled to the actual rendered container width at runtime.
const VIEW_W = 400;
const NODE_GAP_Y = 190;
const NODE_TOP_PAD = 70;
const NODE_BOTTOM_PAD = 90;

// Alternating x positions (percent of VIEW_W) — classic zigzag skill-tree layout
const X_PATTERN = [50, 76, 50, 24, 50, 76, 50, 24];

function getNodeCenters(count: number) {
  const centers: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const xPct = X_PATTERN[i % X_PATTERN.length];
    centers.push({
      x: (xPct / 100) * VIEW_W,
      y: NODE_TOP_PAD + i * NODE_GAP_Y
    });
  }
  return centers;
}

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  const [trackWidth, setTrackWidth] = useState(0);
  const [charPoint, setCharPoint] = useState({ x: 0, y: NODE_TOP_PAD });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [activeIndex, setActiveIndex] = useState(0);

  const nodeCenters = useMemo(() => getNodeCenters(CERTS.length), []);
  const pathHeight = NODE_TOP_PAD + (CERTS.length - 1) * NODE_GAP_Y + NODE_BOTTOM_PAD;
  const pathD = useMemo(() => buildSmoothPath(nodeCenters), [nodeCenters]);

  // Measure rendered track width so we can convert viewBox units -> real px for the character
  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.getBoundingClientRect().width);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.35']
  });

  const clampedProgress = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v)));
  const progressPct = useTransform(clampedProgress, (v) => `${v * 100}%`);

  useMotionValueEvent(clampedProgress, 'change', (latest) => {
    const path = svgPathRef.current;
    if (!path) return;
    const totalLength = path.getTotalLength();
    if (!totalLength) return;

    const targetLength = latest * totalLength;
    const point = path.getPointAtLength(targetLength);

    // Determine facing direction by peeking slightly ahead on the path
    const lookAhead = path.getPointAtLength(Math.min(totalLength, targetLength + 2));
    if (Math.abs(lookAhead.x - point.x) > 0.05) {
      setFacing(lookAhead.x >= point.x ? 1 : -1);
    }

    setCharPoint({ x: point.x, y: point.y });

    const idx = Math.min(CERTS.length - 1, Math.round(latest * (CERTS.length - 1)));
    setActiveIndex(idx);
  });

  const scaleX = trackWidth ? trackWidth / VIEW_W : 1;

  return (
    <section id="certifications" ref={sectionRef} className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <h2 className="text-3xl font-mono font-bold flex items-center gap-3">
              <span className="text-primary">03.</span>
              <span className="text-foreground">CLEARANCES</span>
            </h2>
            <div className="h-px bg-primary/20 flex-grow"></div>

            {/* Streak / XP counters */}
            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-orange-400/10 px-3 py-1.5 text-orange-300">
                <Flame size={14} />
                <span>{CERTS.length} STREAK</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-primary">
                <Zap size={14} />
                <span>{CERTS.length * 100} XP</span>
              </div>
            </div>
          </div>

          <p className="font-mono text-xs text-muted-foreground mb-10">
            Scroll to walk the path — every node is a cleared checkpoint.
          </p>

          {/* Winding skill path */}
          <div
            ref={trackRef}
            className="relative mx-auto w-full max-w-xl"
            style={{ height: pathHeight }}
          >
            <svg
              viewBox={`0 0 ${VIEW_W} ${pathHeight}`}
              width="100%"
              height={pathHeight}
              className="absolute inset-0 overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Base dashed track */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(0,255,65,0.15)"
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="2 14"
              />
              {/* Progress-filled track, clipped by scroll progress */}
              <motion.path
                ref={svgPathRef}
                d={pathD}
                fill="none"
                stroke="rgba(0,255,65,0.75)"
                strokeWidth={6}
                strokeLinecap="round"
                style={{
                  pathLength: clampedProgress,
                }}
              />
            </svg>

            {/* Nodes */}
            {nodeCenters.map((center, i) => {
              const cert = CERTS[i];
              const cleared = i <= activeIndex;
              const leftPct = (center.x / VIEW_W) * 100;
              const isLeftSide = leftPct < 50;

              return (
                <motion.div
                  key={cert.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${leftPct}%`, top: center.y }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className={`relative w-16 h-16 rounded-full flex items-center justify-center border-2 backdrop-blur-sm transition-colors duration-300
                      ${cert.prominent
                        ? cleared
                          ? 'border-[#ffd700] bg-[#ffd700]/15 shadow-[0_0_20px_rgba(255,215,0,0.35)]'
                          : 'border-[#ffd700]/30 bg-black/40'
                        : cleared
                          ? 'border-primary bg-primary/15 shadow-[0_0_18px_rgba(0,255,65,0.3)]'
                          : 'border-primary/25 bg-black/40'
                      }`}
                  >
                    {cleared ? (
                      <BadgeCheck size={26} className={cert.prominent ? 'text-[#ffd700]' : 'text-primary'} />
                    ) : (
                      <LockKeyhole size={22} className="text-muted-foreground/50" />
                    )}
                  </div>

                  {/* Label card, offset to the outer side of the zigzag */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 w-44 pointer-events-none
                      ${isLeftSide ? 'left-full ml-4 text-left' : 'right-full mr-4 text-right'}`}
                  >
                    <div className="rounded-md border border-primary/20 bg-card/80 backdrop-blur-sm px-3 py-2">
                      <p className="font-mono text-[10px] text-muted-foreground mb-0.5">{cert.id}</p>
                      <h3 className={`font-bold font-sans text-sm leading-tight ${cert.prominent ? 'text-[#ffd700]' : 'text-foreground'}`}>
                        {cert.name}
                      </h3>
                      <p className="font-mono text-[10px] text-foreground/60 mt-1">{cert.date}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Walking character following the path */}
            {trackWidth > 0 && (
              <motion.div
                className="absolute pointer-events-none z-10"
                style={{
                  width: CHAR_WIDTH,
                  height: CHAR_HEIGHT,
                  left: 0,
                  top: 0,
                }}
                animate={{
                  x: charPoint.x * scaleX - CHAR_WIDTH / 2,
                  y: charPoint.y - CHAR_HEIGHT + 10,
                }}
                transition={{ type: 'tween', ease: 'linear', duration: 0.05 }}
              >
                <motion.div
                  className="relative w-full h-full"
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-10 h-2.5 rounded-full bg-primary/25 blur-md" />
                  <img
                    src={characterImg}
                    alt="Portfolio guide character walking the certification path"
                    draggable={false}
                    className="relative w-full h-full object-contain drop-shadow-[0_0_14px_rgba(0,255,65,0.4)]"
                    style={{ transform: `scaleX(${facing})` }}
                  />
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
