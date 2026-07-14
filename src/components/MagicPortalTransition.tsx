import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface MagicPortalTransitionProps {
  isActive: boolean;
  onComplete: () => void;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
  bounce: number;
}

export default function MagicPortalTransition({ isActive, onComplete }: MagicPortalTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<"opening" | "stable" | "expanding">("opening");

  useEffect(() => {
    if (!isActive) return;

    // Phase 1: Opening (0 to 1 second)
    const openingTimer = setTimeout(() => {
      setStage("stable");
    }, 1000);

    // Phase 2: Stable swirl, then expand at 2.4 seconds for quicker responsive feel
    const expandTimer = setTimeout(() => {
      setStage("expanding");
    }, 2400);

    // Phase 3: Trigger completion at 3.2 seconds
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(openingTimer);
      clearTimeout(expandTimer);
      clearTimeout(completeTimer);
    };
  }, [isActive, onComplete]);

  // Particle simulation loop
  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: SparkParticle[] = [];

    // Size adjustment handler
    const resizeCanvas = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      canvas.width = rect?.width || window.innerWidth;
      canvas.height = rect?.height || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Dark Ink Blue cosmic magic color palette
    const colors = [
      "#ffffff", // Sparkle highlights
      "#bfdbfe", // Soft sky blue
      "#60a5fa", // Royal light blue
      "#3b82f6", // Vibrant sapphire blue
      "#1d4ed8", // Deep cobalt blue
      "#1e40af", // Rich ink blue
      "#1e3a8a", // Dark navy ink blue
      "#172554", // Deepest space ink
    ];

    const createParticle = (cx: number, cy: number, radius: number, isExpanding: boolean): SparkParticle => {
      const angle = Math.random() * Math.PI * 2;
      // Add small radial randomness for standard crystal texture
      const r = radius + (Math.random() * 16 - 8);
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;

      // Magical vortex sparks flying tangentially with outward expansion forces
      const swirlDirection = 1; // Clockwise Swirl
      const swirlSpeed = 5 + Math.random() * 5;
      const tx = -Math.sin(angle) * swirlDirection * swirlSpeed;
      const ty = Math.cos(angle) * swirlDirection * swirlSpeed;

      // Radial blast speed
      const radialSpeed = 2.0 + Math.random() * 4.0;
      const rx = Math.cos(angle) * radialSpeed;
      const ry = Math.sin(angle) * radialSpeed;

      // Add a bit of random chaotic noise
      const vx = tx + rx + (Math.random() * 2 - 1) * (isExpanding ? 4 : 1.5);
      const vy = ty + ry + (Math.random() * 2 - 1) * (isExpanding ? 4 : 1.5) - (Math.random() * 1.5);

      const maxLife = 45 + Math.random() * 45;

      return {
        x,
        y,
        vx,
        vy,
        size: Math.random() * 3.0 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        life: 0,
        maxLife,
        gravity: 0.06 + Math.random() * 0.08, // Falling sparks gravity
        bounce: 0.15 + Math.random() * 0.25,
      };
    };

    const render = () => {
      // Create a deeper black ink feeling with high-density trails
      ctx.fillStyle = "rgba(4, 10, 25, 0.22)"; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Base radius scales with stages
      let baseRadius = Math.min(canvas.width, canvas.height) * 0.24;
      if (baseRadius < 110) baseRadius = 110;
      if (baseRadius > 195) baseRadius = 195;

      let currentRadius = baseRadius;
      if (stage === "opening") {
        const progress = Math.min(1, particles.length / 500 || 0.15);
        currentRadius = baseRadius * progress;
      }

      // Generate spark ring
      const spawnCount = stage === "expanding" ? 22 : 12;
      for (let i = 0; i < spawnCount; i++) {
        particles.push(createParticle(cx, cy, currentRadius, stage === "expanding"));
      }

      // Update & Draw Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Physics: velocity + gravity
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;

        // Calculate alpha based on life remaining
        p.alpha = 1 - p.life / p.maxLife;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        
        // Deep Ink Blue glow styling
        ctx.shadowBlur = p.size * 5;
        ctx.shadowColor = p.color === "#ffffff" ? "#2563eb" : p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Floor reflection sparks simulation
        const virtualFloor = cy + currentRadius + 120;
        if (p.y > virtualFloor && p.vy > 0) {
          p.y = virtualFloor;
          p.vy = -p.vy * p.bounce;
          p.vx *= 0.82; // Friction
        }

        // Cleanup dead particles
        if (p.life >= p.maxLife || p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          particles.splice(i, 1);
        }
      }

      // Draw Magical Runic Mandala inside the portal!
      ctx.save();
      ctx.translate(cx, cy);
      
      // Dynamic rotation
      const rotationSpeed = (Date.now() / 2800) % (Math.PI * 2);
      ctx.rotate(rotationSpeed);

      let mandalaAlpha = 0.88;
      if (stage === "opening") mandalaAlpha = 0.45;
      if (stage === "expanding") mandalaAlpha = 1.0;
      ctx.globalAlpha = mandalaAlpha;

      const mandalaRadius = currentRadius * 0.92;

      // Style config: Dark Ink Blue Magic Lines
      ctx.strokeStyle = "rgba(37, 99, 235, 0.85)"; // Blue lines
      ctx.shadowColor = "rgba(29, 78, 216, 0.95)"; // Intense deep blue glow
      ctx.shadowBlur = 20;
      ctx.lineWidth = 2.0;

      // Circle 1: Outer Runes Ring
      ctx.beginPath();
      ctx.arc(0, 0, mandalaRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Circle 2: Inner Runic Bounds
      ctx.beginPath();
      ctx.arc(0, 0, mandalaRadius * 0.82, 0, Math.PI * 2);
      ctx.stroke();

      // Circle 3: Center Core
      ctx.beginPath();
      ctx.arc(0, 0, mandalaRadius * 0.28, 0, Math.PI * 2);
      ctx.stroke();

      // Draw Star / Geometric shapes (8-pointed star in Doctor Strange seal)
      ctx.strokeStyle = "rgba(29, 78, 216, 0.8)"; // Cobalt/Royal Blue
      ctx.lineWidth = 1.3;
      
      // Star 1
      ctx.beginPath();
      for (let j = 0; j < 8; j++) {
        const angle = (j * Math.PI * 2) / 8;
        const x = Math.cos(angle) * (mandalaRadius * 0.82);
        const y = Math.sin(angle) * (mandalaRadius * 0.82);
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      // Star 2 (Rotated 45 degrees)
      ctx.rotate(Math.PI / 8);
      ctx.beginPath();
      for (let j = 0; j < 8; j++) {
        const angle = (j * Math.PI * 2) / 8;
        const x = Math.cos(angle) * (mandalaRadius * 0.82);
        const y = Math.sin(angle) * (mandalaRadius * 0.82);
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      // Draw intricate runic ticks on the outer ring (Soft blue contrast)
      ctx.strokeStyle = "rgba(147, 197, 253, 0.88)"; 
      ctx.lineWidth = 1.6;
      for (let k = 0; k < 24; k++) {
        const angle = (k * Math.PI * 2) / 24;
        const x1 = Math.cos(angle) * (mandalaRadius * 0.82);
        const y1 = Math.sin(angle) * (mandalaRadius * 0.82);
        const x2 = Math.cos(angle) * (mandalaRadius * 0.89);
        const y2 = Math.sin(angle) * (mandalaRadius * 0.89);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.restore();

      // Floor reflection line glow (Ink Blue)
      ctx.save();
      const grad = ctx.createLinearGradient(cx - currentRadius, cy + currentRadius + 120, cx + currentRadius, cy + currentRadius + 120);
      grad.addColorStop(0, "rgba(29, 78, 216, 0)");
      grad.addColorStop(0.3, "rgba(30, 58, 138, 0.55)");
      grad.addColorStop(0.5, "rgba(219, 234, 254, 0.95)");
      grad.addColorStop(0.7, "rgba(30, 58, 138, 0.55)");
      grad.addColorStop(1, "rgba(29, 78, 216, 0)");
      
      ctx.shadowColor = "rgba(29, 78, 216, 0.95)";
      ctx.shadowBlur = 20;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx - currentRadius - 60, cy + currentRadius + 120);
      ctx.lineTo(cx + currentRadius + 60, cy + currentRadius + 120);
      ctx.stroke();
      ctx.restore();

      // Virtual wet floor reflection (Decomposing ink blue gradient overlay)
      ctx.save();
      const floorGrad = ctx.createRadialGradient(cx, cy + currentRadius + 150, 10, cx, cy + currentRadius + 150, currentRadius * 1.5);
      floorGrad.addColorStop(0, "rgba(29, 78, 216, 0.22)");
      floorGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, cy + currentRadius + 120, canvas.width, canvas.height - (cy + currentRadius + 120));
      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isActive, stage]);

  if (!isActive) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#020617] flex items-center justify-center overflow-hidden"
    >
      {/* 1. HTML5 Canvas rendering swirling ink sparks and magical reflections */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* 2. Central overlay of rotating high-fidelity magic mandala shield */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-none select-none z-30">
        <AnimatePresence>
          {stage !== "expanding" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, filter: "blur(5px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center"
            >
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
                {/* SVG representation of the magical runic mandala */}
                <motion.svg
                  viewBox="0 0 500 500"
                  className="w-full h-full relative z-10"
                  style={{
                    filter: "drop-shadow(0 0 30px rgba(29, 78, 216, 0.95)) drop-shadow(0 0 10px rgba(30, 58, 138, 0.85))"
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
                >
                  <defs>
                    <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(29, 78, 216, 0.22)" />
                      <stop offset="70%" stopColor="rgba(30, 58, 138, 0.08)" />
                      <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
                    </radialGradient>
                  </defs>

                  {/* Inner ambient glow aura */}
                  <circle cx="250" cy="250" r="230" fill="url(#portalGlow)" />

                  {/* Outer ring */}
                  <circle cx="250" cy="250" r="235" fill="none" stroke="rgba(29, 78, 216, 0.9)" strokeWidth="4.5" />
                  <circle cx="250" cy="250" r="225" fill="none" stroke="rgba(30, 58, 138, 0.7)" strokeWidth="1.8" />

                  {/* Runic text simulations on the outer circular ring */}
                  <g stroke="rgba(29, 78, 216, 0.8)" strokeWidth="1.6" fill="none">
                    {Array.from({ length: 48 }).map((_, i) => {
                      const angle = (i * Math.PI * 2) / 48;
                      const rIn = 227;
                      const rOut = 233;
                      const x1 = 250 + Math.cos(angle) * rIn;
                      const y1 = 250 + Math.sin(angle) * rIn;
                      const x2 = 250 + Math.cos(angle) * rOut;
                      const y2 = 250 + Math.sin(angle) * rOut;
                      const isCross = i % 5 === 0;
                      return (
                        <g key={i}>
                          <line x1={x1} y1={y1} x2={x2} y2={y2} />
                          {isCross && (
                            <line
                              x1={250 + Math.cos(angle + 0.02) * ((rIn + rOut) / 2)}
                              y1={250 + Math.sin(angle + 0.02) * ((rIn + rOut) / 2)}
                              x2={250 + Math.cos(angle - 0.02) * ((rIn + rOut) / 2)}
                              y2={250 + Math.sin(angle - 0.02) * ((rIn + rOut) / 2)}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {/* Ring 2 with runes inside */}
                  <circle cx="250" cy="250" r="195" fill="none" stroke="rgba(29, 78, 216, 0.85)" strokeWidth="2.8" />
                  <circle cx="250" cy="250" r="185" fill="none" stroke="rgba(30, 58, 138, 0.6)" strokeWidth="1.5" />

                  {/* Beautiful Multi-pointed geometric star lattice matching the provided image exactly */}
                  {/* Star 1 (12 points) */}
                  <path
                    d={Array.from({ length: 13 }).map((_, idx) => {
                      const angle = (idx * Math.PI * 2) / 12;
                      const radius = idx % 2 === 0 ? 185 : 110;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
                    }).join(" ") + " Z"}
                    fill="none"
                    stroke="rgba(29, 78, 216, 0.88)"
                    strokeWidth="2.2"
                  />

                  {/* Star 2 (Rotated 12 points) */}
                  <path
                    d={Array.from({ length: 13 }).map((_, idx) => {
                      const angle = (idx * Math.PI * 2) / 12 + Math.PI / 12;
                      const radius = idx % 2 === 0 ? 185 : 110;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
                    }).join(" ") + " Z"}
                    fill="none"
                    stroke="rgba(30, 58, 138, 0.78)"
                    strokeWidth="1.6"
                  />

                  {/* Star 3 (8 points) */}
                  <path
                    d={Array.from({ length: 9 }).map((_, idx) => {
                      const angle = (idx * Math.PI * 2) / 8;
                      const radius = idx % 2 === 0 ? 150 : 90;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
                    }).join(" ") + " Z"}
                    fill="none"
                    stroke="rgba(29, 78, 216, 0.82)"
                    strokeWidth="2"
                  />

                  {/* Star 4 (Rotated 8 points) */}
                  <path
                    d={Array.from({ length: 9 }).map((_, idx) => {
                      const angle = (idx * Math.PI * 2) / 8 + Math.PI / 8;
                      const radius = idx % 2 === 0 ? 150 : 90;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
                    }).join(" ") + " Z"}
                    fill="none"
                    stroke="rgba(30, 58, 138, 0.68)"
                    strokeWidth="1.3"
                  />

                  {/* Middle ring */}
                  <circle cx="250" cy="250" r="95" fill="none" stroke="rgba(29, 78, 216, 0.85)" strokeWidth="2.6" />
                  <circle cx="250" cy="250" r="85" fill="none" stroke="rgba(30, 58, 138, 0.6)" strokeWidth="1.6" />

                  {/* Inner star/polygon */}
                  <polygon
                    points={Array.from({ length: 16 }).map((_, idx) => {
                      const angle = (idx * Math.PI * 2) / 16;
                      const radius = idx % 2 === 0 ? 85 : 55;
                      const x = 250 + Math.cos(angle) * radius;
                      const y = 250 + Math.sin(angle) * radius;
                      return `${x},${y}`;
                    }).join(" ")}
                    fill="none"
                    stroke="rgba(29, 78, 216, 0.88)"
                    strokeWidth="2"
                  />

                  {/* Core Inner Runic Circles & Concentric details */}
                  <circle cx="250" cy="250" r="50" fill="none" stroke="rgba(255, 255, 0, 0.95)" strokeWidth="2.2" />
                  <circle cx="250" cy="250" r="42" fill="none" stroke="rgba(255, 115, 0, 0.9)" strokeWidth="1.4" />
                  
                  {/* Gear/Spokes central core */}
                  <g stroke="rgba(255, 225, 0, 0.98)" strokeWidth="2.2" fill="none">
                    {Array.from({ length: 16 }).map((_, i) => {
                      const angle = (i * Math.PI * 2) / 16;
                      const x1 = 250 + Math.cos(angle) * 32;
                      const y1 = 250 + Math.sin(angle) * 32;
                      const x2 = 250 + Math.cos(angle) * 40;
                      const y2 = 250 + Math.sin(angle) * 40;
                      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
                    })}
                  </g>
                  
                  <circle cx="250" cy="250" r="30" fill="none" stroke="rgba(29, 78, 216, 0.98)" strokeWidth="3.2" />
                  <circle cx="250" cy="250" r="20" fill="none" stroke="rgba(255, 255, 255, 0.95)" strokeWidth="2" className="animate-pulse" />
                  <circle cx="250" cy="250" r="8" fill="rgba(29, 78, 216, 0.95)" />
                </motion.svg>

                {/* Rotating neon outer orbits */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                  className="absolute w-72 h-72 sm:w-80 sm:h-80 border border-dashed border-blue-500/25 rounded-full flex items-center justify-center pointer-events-none"
                />
                <motion.div
                  animate={{ rotate: 180, scale: [0.97, 1.03, 0.97] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                  className="absolute w-[310px] h-[310px] sm:w-[350px] sm:h-[350px] border border-blue-600/15 rounded-full flex items-center justify-center pointer-events-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Deep Ink Blue Full-Screen Flash Burst (Smooth expansion wash-over) */}
      <AnimatePresence>
        {stage === "expanding" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.1 }}
            animate={{ opacity: 1, scale: 2.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a] via-[#1d4ed8] to-[#1e1b4b] rounded-full pointer-events-none mix-blend-screen shadow-[0_0_150px_rgba(29,78,216,1)] z-40"
          />
        )}
      </AnimatePresence>

      {/* Subtle ambient runic text overlays in dark navy blue tone */}
      <div className="absolute top-8 left-8 text-blue-900/10 font-mono text-[10px] uppercase select-none pointer-events-none hidden md:block">
        <div>{"// SECTOR: DARK_INK_COSMIC //"}</div>
        <div>{"// PORTAL_LINK: COBALT_SYNCHRONIZED //"}</div>
        <div>{"// TIME_SEALS: MULTIVERSE_LOCK //"}</div>
      </div>
      <div className="absolute bottom-8 right-8 text-blue-900/10 font-mono text-[10px] uppercase select-none pointer-events-none hidden md:block">
        <div>{"// SYSTEM: INK_BLUE_TRANSITION //"}</div>
        <div>{"// COSMIC_PORTAL_ACTIVE //"}</div>
        <div>{"// CONVERGENCE_OK //"}</div>
      </div>
    </div>
  );
}
