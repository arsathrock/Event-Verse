import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Shield, Lock, Sparkles, Play, Zap, Code, Hourglass, 
  Target, Atom, Cpu, RefreshCw, Terminal, Eye
} from "lucide-react";
import InfinityStone from "./InfinityStone.tsx";

interface SplashScreenProps {
  onEnter: () => void;
}

export default function SplashScreen({ onEnter }: SplashScreenProps) {
  const [bootProgress, setBootProgress] = useState(0);
  const [activeLog, setActiveLog] = useState("INITIALIZING SUIT OS...");

  // Boot status sequence
  useEffect(() => {
    const logs = [
      "ESTABLISHING S.H.I.E.L.D. SECURE COMMS...",
      "ARSATH WAITING FOR YOUR OWNERSHIP...",
      "STARK ARC REACTOR POWER: GENERATING AT 120%...",
      "NANOTECH WEB-SHOOTER CARTRIDGES: OPTIMAL...",
      "AVENGERS INITIATIVE DATABASE ONLINE // READY!"
    ];

    const timer = setInterval(() => {
      setBootProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(timer);
          setActiveLog(logs[logs.length - 1]);
          return 100;
        }
        // Change text based on progress segment
        const logIndex = Math.min(Math.floor((next / 100) * logs.length), logs.length - 1);
        setActiveLog(logs[logIndex]);
        return next;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  // Generate dynamic space embers
  const cosmicEmbers = [
    { id: 1, top: "12%", left: "15%", size: 6, delay: 0, color: "bg-red-500" },
    { id: 2, top: "18%", left: "80%", size: 5, delay: 1.5, color: "bg-yellow-400" },
    { id: 3, top: "75%", left: "8%", size: 8, delay: 0.8, color: "bg-cyan-400" },
    { id: 4, top: "85%", left: "82%", size: 5, delay: 2.2, color: "bg-red-400" },
    { id: 5, top: "45%", left: "90%", size: 7, delay: 1.1, color: "bg-yellow-500" },
    { id: 6, top: "90%", left: "35%", size: 6, delay: 3, color: "bg-cyan-500" },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#0e0202] via-[#050101] to-[#0c051a] flex flex-col items-center justify-start p-4 md:p-8 text-white font-sans selection:bg-red-600 selection:text-white">
      
      {/* Dynamic Cosmic Background Glows (Spidey Crimson & Stark Gold & Avengers Cyan) */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-red-950/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[650px] h-[650px] bg-yellow-950/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Sparkles & Cosmic Embers */}
      {cosmicEmbers.map((emb) => (
        <motion.div
          key={emb.id}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 5 + emb.id,
            repeat: Infinity,
            ease: "easeInOut",
            delay: emb.delay,
          }}
          style={{
            position: "absolute",
            top: emb.top,
            left: emb.left,
            width: emb.size,
            height: emb.size,
          }}
          className={`rounded-full ${emb.color} shadow-[0_0_15px_rgba(239,68,68,0.5)] pointer-events-none`}
        />
      ))}

      {/* Interactive Cyber Web HUD Overlay (Peter Parker Suit Diagnostic) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="webGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Radial Web Spoke Lines */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#ef4444" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="#ef4444" strokeWidth="1" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#ef4444" strokeWidth="1" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#ef4444" strokeWidth="1" strokeDasharray="5,5" />
        
        {/* Concentric Web Rings */}
        <circle cx="50%" cy="50%" r="120" stroke="#ef4444" strokeWidth="1" fill="none" />
        <circle cx="50%" cy="50%" r="240" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3,6" fill="none" />
        <circle cx="50%" cy="50%" r="380" stroke="#06b6d4" strokeWidth="1" fill="none" />
        <circle cx="50%" cy="50%" r="520" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,8" fill="none" />
        
        {/* Spider Emblem Subtle Center Indicator */}
        <path 
          d="M 50% 48% L 49% 51% L 50% 52% L 51% 51% Z" 
          fill="#ef4444" 
          className="animate-pulse" 
          style={{ transformOrigin: 'center' }} 
        />
      </svg>

      {/* Tactical scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_50%,rgba(0,0,0,1)_50%)] bg-[size:100%_4px]" />

      <div className="relative w-full max-w-6xl flex flex-col items-center py-4 z-20 pointer-events-none">
        
        {/* CENTRAL TACTICAL COMPOSITION */}
        <div className="w-full flex items-center justify-center pointer-events-none">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="relative w-full h-[68vh] sm:h-[75vh] min-h-[460px] sm:min-h-[550px] max-h-[610px] sm:max-h-[710px] max-w-[310px] sm:max-w-[490px] bg-[#990000] rounded-[24px] sm:rounded-[38px] shadow-[0_35px_80px_-10px_rgba(0,0,0,0.95)] border border-red-500/20 flex flex-col items-center justify-between p-4 sm:p-8 pointer-events-auto overflow-visible"
          >
            {/* INNER SUIT DIAGNOSTIC & STAR GRID */}
            <div className="absolute inset-0 rounded-[22px] sm:rounded-[36px] overflow-hidden pointer-events-none z-0">
              {/* Sleek Gradient Base: Iron Man Burgundy and Spider Crimson */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#8f0000] via-[#520000] to-[#1a0000]" />
              
              {/* Technical Dot Coordinates */}
              <div 
                className="absolute inset-0 opacity-[0.18]"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(239, 68, 68, 0.5) 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                  backgroundPosition: 'center center'
                }}
              />

              {/* Glowing Laser Sweep / Shield Diagnostics */}
              <motion.div 
                animate={{ y: ["-100%", "450%"] }}
                transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              />
              
              {/* Holographic Angular Frame Decals */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-yellow-400 opacity-60" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-yellow-400 opacity-60" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-yellow-400 opacity-60" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-yellow-400 opacity-60" />
            </div>

            {/* TOP S.H.I.E.L.D. AUTHORIZATION STATUS */}
            <div className="relative z-10 text-center mt-2 px-4 w-full select-none">
             
              <motion.h2 
                animate={{ opacity: [0.9, 1, 0.9] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="font-display text-2xl sm:text-4xl font-extrabold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-white via-yellow-300 to-white drop-shadow-[0_4px_10px_rgba(234,179,8,0.3)] uppercase mt-3"
              >
                KALVIUM
              </motion.h2>
            </div>

            {/* STICKERS COLLAGE: SPIDEY SUIT LOG & CAPTAIN'S STRIKE SQUAD INFO */}
            <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center my-4 overflow-visible">
              
              {/* Angled High-Tech Band crossing the middle */}
              <div className="absolute w-[115%] h-[54px] sm:h-[68px] bg-gradient-to-r from-[#0d0d14] via-[#161a2b] to-[#0d0d14] border-y-2 border-cyan-500/30 flex items-center justify-between px-4 sm:px-7 shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-10 -rotate-[8deg] transform select-none">
                <div className="flex items-center gap-1.5 text-cyan-400 font-black tracking-[0.08em] text-[8px] sm:text-[11px]">
                  <Atom className="h-3 w-3 sm:h-4 sm:w-4 text-cyan-400 animate-spin" />
                  <span className="text-white uppercase tracking-widest font-black">AVENGERS</span>
                </div>
                <div className="flex items-center gap-1.5 text-yellow-400 font-black tracking-[0.08em] text-[8px] sm:text-[11px]">
                  <Target className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 animate-pulse" />
                  <span className="text-yellow-400 uppercase tracking-widest font-black">SPIDEY_OS</span>
                </div>
                <div className="flex items-center gap-1.5 text-red-500 font-black tracking-[0.08em] text-[8px] sm:text-[11px]">
                  <Cpu className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                  <span className="text-white uppercase tracking-widest font-black">TECH_HUB</span>
                </div>
              </div>

              {/* Stark Arc Reactor Holographic Chrono-Core (Pristine White, layered above the band) */}
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="w-18 sm:w-22 h-[170px] sm:h-[260px] bg-slate-950/90 rounded-[24px] sm:rounded-[36px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 sm:py-6 items-center relative z-20 border-2 border-cyan-500/40 backdrop-blur-md"
              >
                {/* Rotating Arc Outer Reactor Ring */}
                <div className="relative w-10 h-10 sm:w-14 h-14 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400 opacity-80"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                    className="absolute inset-1.5 rounded-full border border-yellow-400/50"
                  />
                  {/* Central Core Glowing Star powered by the Power Stone */}
                  <div className="absolute h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-purple-500/10 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.8)] border border-purple-400">
                    <InfinityStone type="power" size={24} interactive={true} />
                  </div>
                </div>
                
                {/* Mid-Core Diagnostic Grid */}
                <div className="text-center">
                  <span className="text-[11px] sm:text-[14px] font-black text-yellow-400 tracking-widest select-none block">STARK</span>
                  <span className="text-[6.5px] sm:text-[8px] font-mono font-bold tracking-[0.25em] text-cyan-400 block mt-0.5">ENERGY CODES</span>
                </div>

                {/* Pulsing Arc Reactor Active status */}
                <div className="flex flex-col items-center gap-1">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-cyan-400 relative flex">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-cyan-400"></span>
                  </span>
                  <span className="text-[7.5px] sm:text-[9px] font-mono font-black tracking-[0.18em] text-cyan-400 uppercase select-none">CORES</span>
                </div>
              </motion.div>

              {/* Left Sticker: PETER_PARKER // SPIDEY DIALS */}
              <motion.div
                initial={{ rotate: -15, scale: 0.9, x: -15 }}
                animate={{ 
                  rotate: -10, 
                  scale: 0.98, 
                  x: 0,
                  y: [0, -7, 0]
                }}
                transition={{ 
                  rotate: { duration: 0.6, delay: 0.35 },
                  scale: { duration: 0.6, delay: 0.35 },
                  y: { repeat: Infinity, duration: 4.8, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.05, rotate: -4, zIndex: 35 }}
                className="absolute left-[-5%] sm:left-[-14%] bg-gradient-to-br from-slate-950 to-slate-900 text-white p-2.5 sm:p-4 shadow-[0_25px_45px_rgba(0,0,0,0.6)] font-mono text-[7px] sm:text-[9.5px] leading-[1.35] text-left w-[115px] sm:w-[170px] rounded-xl sm:rounded-2xl border border-red-500/30 z-30 cursor-grab active:cursor-grabbing select-none"
              >
                <div className="flex items-center justify-between border-b border-red-500/20 pb-2 mb-2 text-[6.5px] sm:text-[8px] text-red-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <Target className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-red-500" />
                    <span>SPIDEY_NET</span>
                  </span>
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-ping" />
                </div>
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="text-yellow-400 font-black">USER: P_PARKER</div>
                  <div className="text-red-400 font-semibold text-[6px] sm:text-[8px]">{"// BIO_STABILITY_OK"}</div>
                  <div className="text-slate-400 text-[6.5px] sm:text-[8px] flex justify-between">
                    <span>AGILITY:</span>
                    <span className="text-green-400 font-bold">100%</span>
                  </div>
                  <div className="text-slate-400 text-[6.5px] sm:text-[8px] flex justify-between">
                    <span>WEB:</span>
                    <span className="text-cyan-400 font-bold">98%</span>
                  </div>
                  <div className="text-slate-400 text-[6.5px] sm:text-[8px] flex justify-between">
                    <span>SUIT:</span>
                    <span className="text-yellow-400 font-bold">OPTIMAL</span>
                  </div>
                  <div className="text-cyan-400 font-bold mt-1 text-center border border-cyan-500/20 py-0.5 rounded text-[6.5px] sm:text-[7.5px] bg-cyan-950/20">
                    SENSE REGISTERED
                  </div>
                </div>
              </motion.div>

              {/* Right Sticker: AVENGERS CLEARANCE CARD */}
              <motion.div
                initial={{ rotate: 16, scale: 0.9, x: 15 }}
                animate={{ 
                  rotate: 11, 
                  scale: 0.98, 
                  x: 0,
                  y: [0, 7, 0]
                }}
                transition={{ 
                  rotate: { duration: 0.6, delay: 0.35 },
                  scale: { duration: 0.6, delay: 0.35 },
                  y: { repeat: Infinity, duration: 4.5, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.05, rotate: 5, zIndex: 35 }}
                className="absolute right-[-7%] sm:right-[-15%] bg-gradient-to-br from-[#121626] to-[#0c0d12] text-white p-2.5 sm:p-4 shadow-[0_25px_45px_rgba(0,0,0,0.6)] rounded-xl sm:rounded-2xl border border-cyan-500/30 z-30 cursor-grab active:cursor-grabbing select-none w-[110px] sm:w-[165px]"
              >
                <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-2 text-[6px] sm:text-[7.5px] text-cyan-400 font-bold uppercase tracking-wider">
                  <span>S.H.I.E.L.D.</span>
                  <Lock className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-yellow-400" />
                </div>
                <div className="flex flex-col gap-0.5 sm:gap-1 text-[7px] sm:text-[8.5px] font-mono">
                  <div className="flex items-center gap-1 sm:gap-2 mb-1">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 animate-pulse fill-cyan-400/10" />
                    <div className="leading-tight">
                      <div className="font-black text-white text-[8.5px] sm:text-[10px]">AVENGERS</div>
                      <div className="text-[6px] sm:text-[7.5px] text-slate-400">LEVEL 9</div>
                    </div>
                  </div>
                  <div className="text-slate-400 border-t border-slate-800 pt-1.5 mt-0.5 space-y-0.5">
                    <div>TEAM: ALPHA</div>
                    <div>SECTOR: Stark</div>
                    <div className="text-yellow-400 font-bold">STANDBY</div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Bottom Header Inside the Card */}
            <div className="relative z-10 w-full text-center mb-3 px-2 select-none">
              <h1 className="font-display text-2xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-red-400 leading-none tracking-wider uppercase drop-shadow-[0_4px_15px_rgba(239,68,68,0.4)] font-orbitron">
                EVENT•VERSE
              </h1>
              <p className="text-[8px] sm:text-[11px] font-mono tracking-[0.25em] text-yellow-400 uppercase mt-3 font-black">
                KALVIUM EVENT HUB 
              </p>
            </div>

          </motion.div>

        </div>        {/* ACTIVE BOOT SEQUENCE DIAGNOSTICS & START PORTAL */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="w-full max-w-[380px] mt-8 flex flex-col items-center space-y-4 relative z-30 pointer-events-auto"
        >
          {/* Sleek, minimal diagnostics loader */}
          {bootProgress < 100 && (
            <div className="w-full space-y-2 px-1">
              <div className="flex justify-between items-center text-[10px] font-mono font-bold text-cyan-400/90 tracking-widest uppercase">
                <span className="truncate max-w-[280px]">{activeLog}</span>
                <span className="text-yellow-400">{bootProgress}%</span>
              </div>
              <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                  style={{ width: `${bootProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Golden Iron Man Repulsor Action Button */}
          <button
            id="btn-splash-enter"
            onClick={onEnter}
            disabled={bootProgress < 100}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-display text-sm font-black tracking-[0.25em] transition-all duration-300 uppercase cursor-pointer relative group overflow-hidden ${
              bootProgress < 100 
              ? "bg-slate-800/40 border border-slate-700 text-slate-500 cursor-not-allowed" 
              : "bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 hover:from-cyan-400 hover:to-blue-500 text-slate-950 hover:text-white shadow-[0_0_35px_rgba(234,179,8,0.45)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] border-2 border-yellow-300 hover:border-cyan-200"
            }`}
          >
            {/* Animated Glow Highlight on Hover */}
            <div className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-shine" />
            
            <Play className={`h-4 w-4 fill-current ${bootProgress < 100 ? "text-slate-500" : "text-slate-950 group-hover:text-white"}`} />
            <span>{bootProgress < 100 ? "BOOTING SYSTEMS" : "START"}</span>
          </button>
        </motion.div>

      </div>
    </div>
  );
}

