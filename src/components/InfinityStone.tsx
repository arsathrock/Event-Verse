import React, { useId } from "react";
import { motion } from "motion/react";

export type StoneType = "space" | "mind" | "reality" | "power" | "time" | "soul";

interface InfinityStoneProps {
  type: StoneType;
  size?: number;
  className?: string;
  interactive?: boolean;
}

const STONE_CONFIGS = {
  space: {
    name: "Space Stone",
    glowColor: "#00ddff",
    innerGlow: "#009dff",
    color1: "#0f172a",
    color2: "#2563eb",
    facets: [
      "M 30,10 L 50,20 L 40,45 L 20,40 Z",
      "M 50,20 L 70,30 L 60,60 L 40,45 Z",
      "M 20,40 L 40,45 L 30,75 L 10,60 Z",
      "M 40,45 L 60,60 L 50,85 L 30,75 Z",
      "M 30,10 L 20,40 L 10,25 Z",
      "M 50,20 L 70,30 L 65,15 Z"
    ]
  },
  mind: {
    name: "Mind Stone",
    glowColor: "#f5de0b",
    innerGlow: "#fffb00",
    color1: "#4b2e05",
    color2: "#f59e0b",
    facets: [
      "M 40,10 L 60,30 L 40,55 L 20,30 Z",
      "M 40,55 L 60,30 L 50,80 L 40,90 Z",
      "M 20,30 L 40,55 L 40,90 L 30,80 Z",
      "M 20,30 L 10,45 L 30,80 Z",
      "M 60,30 L 70,45 L 50,80 Z"
    ]
  },
  reality: {
    name: "Reality Stone",
    glowColor: "#ff0000",
    innerGlow: "#ce0000",
    color1: "#4c1d1d",
    color2: "#f87171",
    facets: [
      "M 35,15 L 55,20 L 45,50 L 25,45 Z",
      "M 55,20 L 75,35 L 65,65 L 45,50 Z",
      "M 25,45 L 45,50 L 35,80 L 15,65 Z",
      "M 45,50 L 65,65 L 55,90 L 35,80 Z",
      "M 35,15 L 25,45 L 15,30 Z",
      "M 55,20 L 75,35 L 70,18 Z"
    ]
  },
  power: {
    name: "Power Stone",
    glowColor: "#8b5cf6",
    innerGlow: "#e9d5ff",
    color1: "#2e1064",
    color2: "#7c3aed",
    facets: [
      "M 30,15 L 50,15 L 60,40 L 40,50 L 20,40 Z",
      "M 20,40 L 40,50 L 30,85 L 15,65 Z",
      "M 40,50 L 60,40 L 65,65 L 50,85 L 30,85 Z",
      "M 30,15 L 20,40 L 10,25 Z",
      "M 50,15 L 60,40 L 70,25 Z"
    ]
  },
  time: {
    name: "Time Stone",
    glowColor: "#00d41c",
    innerGlow: "#00ff59",
    color1: "#0f4d34",
    color2: "#22c55e",
    facets: [
      "M 40,15 L 55,30 L 45,55 L 25,45 Z",
      "M 55,30 L 70,45 L 55,75 L 45,55 Z",
      "M 25,45 L 45,55 L 35,85 L 15,70 Z",
      "M 45,55 L 55,75 L 45,90 L 35,85 Z",
      "M 40,15 L 25,45 L 15,25 Z"
    ]
  },
  soul: {
    name: "Soul Stone",
    glowColor: "#ff8800",
    innerGlow: "#ff6200",
    color1: "#7c2d12",
    color2: "#fb923c",
    facets: [
      "M 35,10 L 55,25 L 45,55 L 25,40 Z",
      "M 55,25 L 75,40 L 60,75 L 45,55 Z",
      "M 25,40 L 45,55 L 35,85 L 15,65 Z",
      "M 45,55 L 60,75 L 45,90 L 35,85 Z",
      "M 35,10 L 25,40 L 15,20 Z"
    ]
  }
};

export default function InfinityStone({ type, size = 80, className = "", interactive = true }: InfinityStoneProps) {
  const config = STONE_CONFIGS[type];
  const uniqueId = useId().replace(/:/g, "");

  const gradId = `grad-${type}-${uniqueId}`;
  const lightFacetId = `facet-light-${type}-${uniqueId}`;
  const darkFacetId = `facet-dark-${type}-${uniqueId}`;

  return (
    <motion.div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size, maxWidth: "100%", maxHeight: "100%" }}
      animate={
        interactive
          ? {
              y: [0, -10, 0],
              rotate: [0, 3, -3, 0],
              scale: [1, 1.03, 0.97, 1]
            }
          : {}
      }
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        className="relative"
        animate={
          interactive
            ? {
                rotate: [0, 1.5, 0, -1.5, 0],
                opacity: [0.95, 1, 0.95]
              }
            : {}
        }
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor={config.innerGlow} />
            <stop offset="100%" stopColor={config.color1} />
          </radialGradient>

          <linearGradient id={lightFacetId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id={darkFacetId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.6)" />
          </linearGradient>
        </defs>

        <g>
          {config.facets.map((path, idx) => (
            <g key={idx}>
              <path
                d={path}
                fill={`url(#${gradId})`}
                stroke="rgba(255, 255, 255, 0.35)"
                strokeWidth="0.75"
                opacity={0.95}
              />
              <path
                d={path}
                fill={idx % 2 === 0 ? `url(#${lightFacetId})` : `url(#${darkFacetId})`}
                style={{ mixBlendMode: idx % 2 === 0 ? "overlay" : "multiply" }}
                opacity={idx % 2 === 0 ? 0.55 : 0.6}
              />
            </g>
          ))}
        </g>
      </motion.svg>

      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-1/4 left-1/4 w-1 h-1 rounded-full bg-white opacity-80 animate-ping" />
        <span className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-white opacity-60 animate-pulse" />
      </div>
    </motion.div>
  );
}
