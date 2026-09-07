import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, CheckCircle2, ShieldCheck, ArrowRight, Play, Pause } from 'lucide-react';

interface BrandIntroSplashProps {
  onComplete: () => void;
  appName?: string;
  version?: string;
}

export const BrandIntroSplash: React.FC<BrandIntroSplashProps> = ({
  onComplete,
  appName = "INNOVATION ENGINE",
  version = "v5.1.4"
}) => {
  const [phase, setPhase] = useState<'disassembly' | 'structure' | 'execute' | 'done'>('disassembly');
  const [activeSloganIndex, setActiveSloganIndex] = useState<number>(0);
  const [countdown, setCountdown] = useState<number>(7);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Store onComplete in ref to avoid effect resets on parent re-renders
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const sloganSteps = [
    { word: "ANALYZE", detail: "Scanning global B2B trade bottlenecks & verifiable willingness-to-pay", color: "text-amber-400" },
    { word: "STRUCTURE", detail: "Assembling anti-hype multi-agent governance & validation rubric", color: "text-cyan-400" },
    { word: "EXECUTE", detail: "Locking production blueprints, GitHub export & execution gates", color: "text-emerald-400" }
  ];

  // Stage timeline progression
  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase('structure');
      setActiveSloganIndex(1);
    }, 1800);

    const t2 = setTimeout(() => {
      setPhase('execute');
      setActiveSloganIndex(2);
    }, 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Countdown timer for automatic entrance
  useEffect(() => {
    if (isPaused) return;

    if (countdown <= 0) {
      onCompleteRef.current();
      return;
    }

    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, isPaused]);

  return (
    <div className="fixed inset-0 z-[99999] bg-stone-950 flex flex-col items-center justify-center p-4 overflow-hidden select-none">
      {/* High-tech background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371f_1px,transparent_1px),linear-gradient(to_bottom,#1f29371f_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Atmospheric ambient glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" style={{ transform: 'translate(60px, -60px)' }} />

      {/* Top Controls: Pause/Play & Enter Engine */}
      <div className="absolute top-5 right-5 flex items-center gap-3 z-20">
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="px-3 py-1.5 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-stone-300 text-xs font-mono border border-stone-800 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-cyan-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>

        <button
          onClick={() => onCompleteRef.current()}
          className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-stone-950 text-xs font-black font-mono shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <span>Enter Engine ({countdown}s)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-xl w-full text-center space-y-6 sm:space-y-8">
        {/* Animated Deconstructing / Reassembling 3D Isometric Logo */}
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_35px_rgba(6,182,212,0.35)]">
            <defs>
              <linearGradient id="introCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
              <linearGradient id="introAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* Wireframe isometric cube nodes */}
            <motion.g
              animate={{
                rotate: phase === 'disassembly' ? -20 : phase === 'structure' ? 10 : 0,
                scale: phase === 'disassembly' ? 0.9 : phase === 'execute' ? 1.05 : 1
              }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{ transformOrigin: "100px 100px" }}
            >
              {/* Top Isometric Face / Disassembled Plate */}
              <motion.polygon
                points="100,28 155,58 100,88 45,58"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="2.5"
                animate={{
                  y: phase === 'disassembly' ? -28 : phase === 'structure' ? -8 : 0,
                  opacity: phase === 'disassembly' ? 0.7 : 0.95
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              {/* Left Isometric Wireframe Grid Face */}
              <motion.polygon
                points="45,58 100,88 100,150 45,120"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="2"
                animate={{
                  x: phase === 'disassembly' ? -26 : phase === 'structure' ? -6 : 0,
                  opacity: phase === 'disassembly' ? 0.6 : 0.9
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              {/* Inner 'F' glyph for Frameworks */}
              <motion.path
                d="M 60,82 L 85,96 M 60,82 L 60,118 M 60,98 L 78,108"
                stroke="#94a3b8"
                strokeWidth="3"
                strokeLinecap="round"
                animate={{
                  opacity: phase === 'disassembly' ? 0.4 : 1
                }}
              />

              {/* Right Faceted Diamond Front - The Luminous X+ Face */}
              <motion.polygon
                points="100,88 155,58 155,120 100,150"
                fill="url(#introCyanGrad)"
                fillOpacity="0.25"
                stroke="#06b6d4"
                strokeWidth="2.5"
                animate={{
                  x: phase === 'disassembly' ? 26 : phase === 'structure' ? 6 : 0,
                  opacity: phase === 'disassembly' ? 0.75 : 1
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              {/* Bold Neon 'X' and elevated '+' glyphs */}
              <motion.g
                animate={{
                  scale: phase === 'execute' ? 1.08 : 1,
                  opacity: phase === 'disassembly' ? 0.5 : 1
                }}
                transition={{ duration: 0.6 }}
              >
                <line x1="114" y1="102" x2="138" y2="128" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                <line x1="138" y1="102" x2="114" y2="128" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
                <line x1="145" y1="92" x2="145" y2="102" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="140" y1="97" x2="150" y2="97" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" />
              </motion.g>

              {/* Coordinate Corner Nodes */}
              <circle cx="100" cy="28" r="3.5" fill="#38bdf8" />
              <circle cx="155" cy="58" r="3.5" fill="#22d3ee" />
              <circle cx="100" cy="88" r="3.5" fill="#ffffff" />
              <circle cx="45" cy="58" r="3.5" fill="#64748b" />
              <circle cx="45" cy="120" r="3.5" fill="#475569" />
              <circle cx="155" cy="120" r="3.5" fill="#06b6d4" />
              <circle cx="100" cy="150" r="3.5" fill="#0891b2" />
            </motion.g>
          </svg>
        </div>

        {/* Brand Name & Identity */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="font-sans font-black text-3xl tracking-tight text-white">
              Frameworks
            </span>
            <span className="font-sans font-black text-3xl text-cyan-400">
              x+
            </span>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              FWXplus
            </span>
          </div>

          <h2 className="text-lg font-mono font-bold tracking-wider text-stone-300">
            {appName}
          </h2>
        </div>

        {/* Slogan Morphing Stages */}
        <div className="h-20 flex flex-col items-center justify-center space-y-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSloganIndex}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-center gap-2">
                <span className={`text-2xl sm:text-3xl font-black font-mono tracking-widest ${sloganSteps[activeSloganIndex].color}`}>
                  {sloganSteps[activeSloganIndex].word}.
                </span>
                <span className="text-xs font-mono text-stone-500">
                  [Stage {activeSloganIndex + 1}/3]
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-400 font-medium max-w-md px-4">
                {sloganSteps[activeSloganIndex].detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar and Status */}
        <div className="w-72 space-y-3 pt-2">
          <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden border border-stone-800">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-400"
              initial={{ width: "10%" }}
              animate={{
                width: phase === 'disassembly' ? "35%" : phase === 'structure' ? "70%" : "100%"
              }}
              transition={{ duration: 1.1, ease: "linear" }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
            <span className="flex items-center gap-1 text-stone-400">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Firmware {version}</span>
            </span>
            <span className="text-amber-400 font-bold">Auto-entry in {countdown}s</span>
          </div>

          {/* Large Action Button */}
          <button
            onClick={() => onCompleteRef.current()}
            className="w-full py-3 bg-gradient-to-r from-cyan-400 via-cyan-500 to-amber-400 hover:from-cyan-300 hover:to-amber-300 text-stone-950 font-black text-sm rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <Sparkles className="w-4 h-4 fill-current" />
            <span>Launch Innovation Engine Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
