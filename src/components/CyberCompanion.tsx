import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import characterImg from '@/assets/character.png';

// Character sprite is ~196x600 (w:h). Keep aspect ratio consistent everywhere.
const SPRITE_ASPECT = 196 / 600;
const CHAR_HEIGHT = 150; // px, on-screen render height
const CHAR_WIDTH = CHAR_HEIGHT * SPRITE_ASPECT;

type Mood = 'idle' | 'walk' | 'wave' | 'surprised' | 'point';

interface Speech {
  text: string;
  id: number;
}

const IDLE_LINES = [
  "Scrolling through my work? 👀",
  "Psst... check out ~/projects",
  "Systems nominal. All green.",
  "I build things. You should see them.",
  "Feel free to click around!",
];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function CyberCompanion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 40, y: 0 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [mood, setMood] = useState<Mood>('idle');
  const [speech, setSpeech] = useState<Speech | null>(null);
  const [ready, setReady] = useState(false);

  const mouseRef = useRef({ x: -9999, y: -9999 });
  const posRef = useRef(pos);
  posRef.current = pos;
  const speechIdRef = useRef(0);
  const roamTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionCooldown = useRef(0);

  const say = useCallback((text: string, duration = 3200) => {
    const id = ++speechIdRef.current;
    setSpeech({ text, id });
    window.setTimeout(() => {
      setSpeech((current) => (current?.id === id ? null : current));
    }, duration);
  }, []);

  // Initial entrance + Tamil greeting ("Vannakkam")
  useEffect(() => {
    const startY = window.innerHeight - CHAR_HEIGHT - 24;
    setPos({ x: window.innerWidth * 0.5 - CHAR_WIDTH / 2, y: startY });

    const t1 = window.setTimeout(() => {
      setReady(true);
      setMood('wave');
      say('வணக்கம்! (Vannakkam!) 🙏', 3600);
    }, 500);

    const t2 = window.setTimeout(() => setMood('idle'), 3300);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [say]);

  // Track mouse position globally
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Roaming logic: periodically walk to a new random spot on screen
  useEffect(() => {
    if (!ready) return;

    let cancelled = false;

    const roam = () => {
      if (cancelled) return;

      const margin = 20;
      const maxX = Math.max(margin, window.innerWidth - CHAR_WIDTH - margin);
      const groundY = window.innerHeight - CHAR_HEIGHT - 24;
      const targetX = randomBetween(margin, maxX);

      const current = posRef.current;
      setFacing(targetX >= current.x ? 1 : -1);
      setMood('walk');
      setPos({ x: targetX, y: groundY });

      const distance = Math.abs(targetX - current.x);
      const walkDuration = Math.max(1800, distance * 9); // ms, roughly speed-consistent

      roamTimeoutRef.current = window.setTimeout(() => {
        if (cancelled) return;
        setMood('idle');
        if (Math.random() < 0.3) {
          say(IDLE_LINES[Math.floor(Math.random() * IDLE_LINES.length)]);
        }
        roamTimeoutRef.current = window.setTimeout(roam, randomBetween(4000, 8000));
      }, walkDuration);
    };

    const kickoff = window.setTimeout(roam, 4200);

    return () => {
      cancelled = true;
      window.clearTimeout(kickoff);
      if (roamTimeoutRef.current) window.clearTimeout(roamTimeoutRef.current);
    };
  }, [ready, say]);

  // React to cursor proximity
  useEffect(() => {
    if (!ready) return;
    let raf: number;

    const tick = () => {
      const now = performance.now();
      const { x, y } = posRef.current;
      const cx = x + CHAR_WIDTH / 2;
      const cy = y + CHAR_HEIGHT / 2;
      const dx = mouseRef.current.x - cx;
      const dy = mouseRef.current.y - cy;
      const dist = Math.hypot(dx, dy);

      // Face the cursor while idle/roaming, no hard interruption of walking
      if (dist < 260 && now > reactionCooldown.current) {
        setFacing(dx >= 0 ? 1 : -1);
        if (dist < 90) {
          setMood('surprised');
          reactionCooldown.current = now + 2600;
          say('Ayyo! Personal space! 😄', 1800);
          window.setTimeout(() => setMood('idle'), 900);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, say]);

  // Reposition gently on window resize so the character stays on-screen
  useEffect(() => {
    const handleResize = () => {
      setPos((p) => ({
        x: Math.min(p.x, window.innerWidth - CHAR_WIDTH - 10),
        y: window.innerHeight - CHAR_HEIGHT - 24,
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const bobbing = mood === 'walk';

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[60]"
      aria-hidden="true"
    >
      <motion.div
        className="absolute pointer-events-auto cursor-pointer select-none"
        style={{ width: CHAR_WIDTH, height: CHAR_HEIGHT }}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'tween', ease: 'linear', duration: mood === 'walk' ? undefined : 0.6 }}
        onClick={() => {
          setMood('point');
          say('Try the ~/hire button up top! 🚀', 2600);
          window.setTimeout(() => setMood('idle'), 1200);
        }}
      >
        <motion.div
          className="relative w-full h-full"
          animate={
            bobbing
              ? { y: [0, -6, 0] }
              : mood === 'surprised'
                ? { y: [0, -10, 0], scale: [1, 1.08, 1] }
                : { y: [0, -3, 0] }
          }
          transition={
            bobbing
              ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {/* Ground glow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 rounded-full bg-primary/25 blur-md" />

          <motion.img
            src={characterImg}
            alt="Portfolio guide character"
            draggable={false}
            className="relative w-full h-full object-contain drop-shadow-[0_0_18px_rgba(0,255,65,0.35)]"
            style={{ scaleX: facing }}
            animate={
              mood === 'wave'
                ? { rotate: [0, -4, 4, -4, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 0.6, repeat: mood === 'wave' ? Infinity : 0 }}
          />
        </motion.div>

        <AnimatePresence>
          {speech && (
            <motion.div
              key={speech.id}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap
                         rounded-md border border-primary/50 bg-black/85 backdrop-blur-sm
                         px-3 py-1.5 text-xs font-mono text-primary shadow-[0_0_15px_rgba(0,255,65,0.25)]"
            >
              {speech.text}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 rotate-45 bg-black/85 border-r border-b border-primary/50" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
