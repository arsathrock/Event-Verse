import React from "react";
import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Heart, 
  Zap, 
  Mail
} from "lucide-react";
import InfinityStone from "./InfinityStone.tsx";

interface AboutHubProps {
  key?: string;
  onExplore: () => void;
}

export default function AboutHub({ onExplore }: AboutHubProps) {
  return (
    <motion.div
      key="about-hub"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-10 relative"
    >
      {/* Title & Brand Comic Panel - Optimized for mobile paddings with Reality Stone Red glow */}
      <div className="relative overflow-hidden rounded-3xl border-4 border-red-600 bg-slate-950 p-4 xs:p-6 md:p-10 shadow-[0_20px_50px_rgba(239,68,68,0.35)]">
        {/* Reality Stone (Red) Floating Decorator - Bigger size, No text label */}
        <div className="absolute top-4 left-4 z-30 select-none pointer-events-auto">
          <InfinityStone type="reality" size={85} />
        </div>

        {/* Glowing Web background effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-500 via-transparent to-transparent" />
        
        {/* CSS Web Pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(circle, transparent 20%, #1e293b 20%, #1e293b 21%, transparent 21%),
              radial-gradient(circle, transparent 40%, #1e293b 40%, #1e293b 41%, transparent 41%),
              radial-gradient(circle, transparent 60%, #1e293b 60%, #1e293b 61%, transparent 61%),
              radial-gradient(circle, transparent 80%, #1e293b 80%, #1e293b 81%, transparent 81%),
              linear-gradient(0deg, transparent 49%, #1e293b 49%, #1e293b 51%, transparent 51%),
              linear-gradient(90deg, transparent 49%, #1e293b 49%, #1e293b 51%, transparent 51%),
              linear-gradient(45deg, transparent 49%, #1e293b 49%, #1e293b 51%, transparent 51%),
              linear-gradient(-45deg, transparent 49%, #1e293b 49%, #1e293b 51%, transparent 51%)
            `,
            backgroundSize: '200px 200px',
            backgroundPosition: 'center center'
          }}
        />

        {/* Comic Ribbon Badge */}
        <div className="absolute top-0 right-12 transform -translate-y-1/3 bg-red-600 text-slate-950 px-4 py-1.5 rounded-b-xl border-x-2 border-b-2 border-slate-950 text-[10px] font-black tracking-widest uppercase font-mono shadow-md z-20">
          ISSUE #01 // CREATOR HERO
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          {/* Custom Spider-Man Mask SVG Graphic */}
          <div className="relative shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-slate-950 bg-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.5)] group overflow-hidden">
            {/* Spider web lines on the mask */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_bottom,transparent_49%,#000_50%,transparent_51%)] bg-[size:100%_12px]" />
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,transparent_49%,#000_50%,transparent_51%)] bg-[size:12px_100%]" />
            
            {/* Hologram eyes */}
            <svg viewBox="0 0 100 100" className="w-20 h-20 relative z-10 drop-shadow-[0_4px_10px_rgba(255,255,255,0.8)] transition-transform duration-300 group-hover:scale-105">
              {/* Left Spidey Eye */}
              <polygon 
                points="20,45 42,42 45,65 24,65" 
                fill="white" 
                stroke="#000000" 
                strokeWidth="5" 
                strokeLinejoin="round" 
              />
              {/* Right Spidey Eye */}
              <polygon 
                points="80,45 58,42 55,65 76,65" 
                fill="red" 
                stroke="#000000" 
                strokeWidth="5" 
                strokeLinejoin="round" 
              />
            </svg>

            {/* Glowing heartbeat */}
            <div className="absolute inset-0 bg-red-500 animate-pulse mix-blend-overlay opacity-30" />
          </div>

          <div className="space-y-4 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-[10px] font-bold tracking-widest text-red-400 uppercase font-mono">
              <Zap className="h-3 w-3 text-red-500 animate-bounce" />
              <span>CREATOR & FOUNDER & BACKEND DEVELOPER</span>
            </div>

            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight uppercase leading-none">
              <span className="text-red-500 bg-slate-950 px-3 py-1 inline-block border-2 border-red-600 rounded-lg -rotate-1 shadow-md hover:rotate-0 transition-transform duration-200">ARSATH SUHAIL</span>
            </h2>

            <p className="text-slate-300 text-sm md:text-base max-w-xl font-medium leading-relaxed">
              With great backend power comes great system responsibility! I'm the architect behind the <span className="text-red-400 font-bold">Kalvium Event Hub</span>, building robust servers, API orchestrations, and high-performance reactive systems.
            </p>

            {/* Social Connection Grid */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a 
                href="https://github.com/arsathrock" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border-2 border-red-600/30 text-xs font-mono font-bold text-slate-300 hover:text-white hover:border-red-500 hover:bg-red-950/30 transition-all shadow-[0_4px_12px_rgba(239,68,68,0.15)] hover:scale-105 active:scale-95"
              >
                <Github className="h-4 w-4 text-red-500 animate-pulse" />
                <span>GITHUB</span>
              </a>
              <a 
                href="https://linkedin.com/in/arsathsuhail" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border-2 border-blue-600/30 text-xs font-mono font-bold text-slate-300 hover:text-white hover:border-blue-500 hover:bg-blue-950/30 transition-all shadow-[0_4px_12px_rgba(37,99,235,0.15)] hover:scale-105 active:scale-95"
              >
                <Linkedin className="h-4 w-4 text-blue-500 animate-pulse" />
                <span>LINKEDIN</span>
              </a>
              <a 
                href="mailto:rafiibrahim818@gmail.com" 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border-2 border-red-600/30 text-xs font-mono font-bold text-slate-300 hover:text-white hover:border-red-500 hover:bg-red-950/30 transition-all shadow-[0_4px_12px_rgba(239,68,68,0.15)] hover:scale-105 active:scale-95"
              >
                <Mail className="h-4 w-4 text-red-500" />
                <span>EMAIL</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Spidey Comic Action Banner Callout */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-red-950 via-slate-950 to-red-950 border-2 border-red-600 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_15px_40px_rgba(239,68,68,0.2)]">
        <div className="space-y-1.5 text-center sm:text-left">
          <h4 className="font-display text-md font-black text-white uppercase tracking-wider flex items-center gap-1.5 justify-center sm:justify-start">
            <Heart className="h-4 w-4 text-red-500 animate-pulse shrink-0" />
            <span>SWING BACK INTO ACTION</span>
          </h4>
          <p className="text-slate-400 text-xs max-w-lg leading-relaxed">
            Ready to explore student opportunities and coding events? Swing back into the active event database and discover milestones!
          </p>
        </div>

        <button
          id="btn-about-explore"
          onClick={onExplore}
          className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-slate-950 font-display text-xs font-black tracking-widest transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] uppercase shrink-0 border-2 border-slate-950 shadow-md"
        >
          EXPLORE OPPORTUNITIES!
        </button>
      </div>
    </motion.div>
  );
}
