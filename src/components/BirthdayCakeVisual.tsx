"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { CakeId } from "@/lib/types";

interface BirthdayCakeVisualProps {
  cakeStyle: CakeId;
  recipientName: string;
  age: number;
  candlesLit?: boolean;
  compact?: boolean;
  className?: string;
}

interface CakePalette {
  plate: string;
  plateRim: string;
  bottomTier: string;
  bottomShade: string;
  topTier: string;
  topShade: string;
  icing: string;
  icingHighlight: string;
  candleBody: string;
  candleStripe: string;
  plaqueBg: string;
  plaqueBorder: string;
  plaqueText: string;
  topperColor: string;
}

const PALETTES: Record<CakeId, CakePalette> = {
  classic: {
    plate: "#f8fafc",
    plateRim: "#cbd5e1",
    bottomTier: "#fff1f2",
    bottomShade: "#ffe4e6",
    topTier: "#ffffff",
    topShade: "#fce7f3",
    icing: "#fb7185",
    icingHighlight: "#fda4af",
    candleBody: "#fef08a",
    candleStripe: "#f43f5e",
    plaqueBg: "#fff1f2",
    plaqueBorder: "#fb7185",
    plaqueText: "#9f1239",
    topperColor: "#e11d48",
  },
  chocolate: {
    plate: "#fef3c7",
    plateRim: "#d97706",
    bottomTier: "#451a03",
    bottomShade: "#290f02",
    topTier: "#78350f",
    topShade: "#451a03",
    icing: "#271206",
    icingHighlight: "#92400e",
    candleBody: "#fde68a",
    candleStripe: "#b45309",
    plaqueBg: "#fef3c7",
    plaqueBorder: "#d97706",
    plaqueText: "#451a03",
    topperColor: "#f59e0b",
  },
  strawberry: {
    plate: "#fff1f2",
    plateRim: "#f9a8d4",
    bottomTier: "#fbcfe8",
    bottomShade: "#f472b6",
    topTier: "#fdf2f8",
    topShade: "#fbcfe8",
    icing: "#ec4899",
    icingHighlight: "#f9a8d4",
    candleBody: "#ffffff",
    candleStripe: "#ec4899",
    plaqueBg: "#ffffff",
    plaqueBorder: "#ec4899",
    plaqueText: "#9d174d",
    topperColor: "#db2777",
  },
  "luxury-gold": {
    plate: "#1c1917",
    plateRim: "#fbbf24",
    bottomTier: "#1c1917",
    bottomShade: "#0c0a09",
    topTier: "#292524",
    topShade: "#1c1917",
    icing: "#f59e0b",
    icingHighlight: "#fde68a",
    candleBody: "#fef3c7",
    candleStripe: "#d97706",
    plaqueBg: "#0c0a09",
    plaqueBorder: "#fbbf24",
    plaqueText: "#fde68a",
    topperColor: "#fbbf24",
  },
  floral: {
    plate: "#fafaf9",
    plateRim: "#d6d3d1",
    bottomTier: "#fef2f2",
    bottomShade: "#fce7f3",
    topTier: "#fffbeb",
    topShade: "#fef3c7",
    icing: "#fbcfe8",
    icingHighlight: "#ffffff",
    candleBody: "#ecfdf5",
    candleStripe: "#34d399",
    plaqueBg: "#ffffff",
    plaqueBorder: "#f472b6",
    plaqueText: "#831843",
    topperColor: "#db2777",
  },
  cartoon: {
    plate: "#e0f2fe",
    plateRim: "#0284c7",
    bottomTier: "#fde047",
    bottomShade: "#facc15",
    topTier: "#a78bfa",
    topShade: "#8b5cf6",
    icing: "#38bdf8",
    icingHighlight: "#7dd3fc",
    candleBody: "#fb7185",
    candleStripe: "#ffffff",
    plaqueBg: "#ffffff",
    plaqueBorder: "#1e1b4b",
    plaqueText: "#1e1b4b",
    topperColor: "#f43f5e",
  },
  minimalist: {
    plate: "#fafaf9",
    plateRim: "#a8a29e",
    bottomTier: "#f5f5f4",
    bottomShade: "#e7e5e4",
    topTier: "#fafaf9",
    topShade: "#f5f5f4",
    icing: "#e7e5e4",
    icingHighlight: "#ffffff",
    candleBody: "#292524",
    candleStripe: "#57534e",
    plaqueBg: "#fafaf9",
    plaqueBorder: "#78716c",
    plaqueText: "#1c1917",
    topperColor: "#292524",
  },
  fantasy: {
    plate: "#1e1b4b",
    plateRim: "#a855f7",
    bottomTier: "#312e81",
    bottomShade: "#1e1b4b",
    topTier: "#581c87",
    topShade: "#3b0764",
    icing: "#c084fc",
    icingHighlight: "#67e8f9",
    candleBody: "#e0e7ff",
    candleStripe: "#a855f7",
    plaqueBg: "#1e1b4b",
    plaqueBorder: "#c084fc",
    plaqueText: "#f3e8ff",
    topperColor: "#67e8f9",
  },
};

function Flame({
  x,
  y,
  lit,
  delay = 0,
}: {
  x: number;
  y: number;
  lit: boolean;
  delay?: number;
}) {
  return (
    <g>
      <AnimatePresence>
        {lit ? (
          <motion.g
            key="flame"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.2, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            {/* Outer warm halo */}
            <circle cx={x} cy={y - 10} r={14} fill="#fde047" opacity={0.28} />
            <g
              className="animate-flame"
              style={{
                transformOrigin: `${x}px ${y}px`,
                animationDelay: `${delay}s`,
              }}
            >
              <path
                d={`M${x} ${y - 22} C${x + 8} ${y - 10}, ${x + 6} ${y}, ${x} ${y} C${x - 6} ${y}, ${x - 8} ${y - 10}, ${x} ${y - 22} Z`}
                fill="#f97316"
              />
              <path
                d={`M${x} ${y - 16} C${x + 4} ${y - 8}, ${x + 3} ${y - 1}, ${x} ${y - 1} C${x - 3} ${y - 1}, ${x - 4} ${y - 8}, ${x} ${y - 16} Z`}
                fill="#fef08a"
              />
            </g>
          </motion.g>
        ) : (
          <motion.path
            key="smoke"
            d={`M${x} ${y - 2} Q${x + 5} ${y - 14} ${x - 2} ${y - 24}`}
            stroke="#cbd5e1"
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
            initial={{ opacity: 0.7, pathLength: 0 }}
            animate={{ opacity: 0, pathLength: 1, y: -12 }}
            transition={{ duration: 1.1 }}
          />
        )}
      </AnimatePresence>
    </g>
  );
}

export function BirthdayCakeVisual({
  cakeStyle,
  recipientName,
  age,
  candlesLit = true,
  compact = false,
  className = "",
}: BirthdayCakeVisualProps) {
  const p = PALETTES[cakeStyle];
  const isCartoon = cakeStyle === "cartoon";
  const strokeColor = isCartoon ? "#1e1b4b" : "none";
  const strokeW = isCartoon ? 3.5 : 0;

  const displayName = (recipientName || "Friend").trim();
  const truncatedName =
    displayName.length > 14 ? `${displayName.slice(0, 13)}…` : displayName;

  const candlePositions =
    cakeStyle === "minimalist" ? [200] : [155, 200, 245];

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 400 350"
        className="w-full h-auto drop-shadow-[0_18px_34px_rgba(15,23,42,0.18)]"
        role="img"
        aria-label={`${cakeStyle} birthday cake for ${displayName}, turning ${age}`}
      >
        <defs>
          <linearGradient id={`plate-${cakeStyle}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={p.plateRim} />
            <stop offset="50%" stopColor={p.plate} />
            <stop offset="100%" stopColor={p.plateRim} />
          </linearGradient>
          <linearGradient id={`gold-${cakeStyle}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Pedestal stand */}
        <path
          d="M170 296 L230 296 L248 332 L152 332 Z"
          fill={p.plateRim}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />
        <ellipse
          cx="200"
          cy="332"
          rx="62"
          ry="10"
          fill={p.plate}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />
        {/* Cake plate */}
        <ellipse
          cx="200"
          cy="294"
          rx="145"
          ry="22"
          fill={`url(#plate-${cakeStyle})`}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />
        <ellipse cx="200" cy="290" rx="132" ry="16" fill={p.plate} />

        {/* Bottom Tier */}
        <path
          d="M84 210 L84 282 C84 295, 316 295, 316 282 L316 210 Z"
          fill={p.bottomTier}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />
        {/* Subtle shading on right */}
        <path
          d="M250 210 L250 290 C288 289, 316 286, 316 282 L316 210 Z"
          fill={p.bottomShade}
          opacity={0.45}
        />
        <ellipse
          cx="200"
          cy="210"
          rx="116"
          ry="16"
          fill={p.bottomTier}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />

        {/* Bottom Tier Icing Drip */}
        {cakeStyle !== "minimalist" && (
          <path
            d="M84 210 C84 222, 102 222, 106 236 C110 248, 124 248, 128 232 C132 220, 152 220, 156 242 C160 256, 178 254, 182 232 C186 220, 212 220, 218 238 C222 250, 240 248, 244 230 C248 218, 268 220, 274 236 C280 248, 296 244, 300 228 C304 218, 316 218, 316 210 C316 198, 84 198, 84 210 Z"
            fill={p.icing}
            stroke={strokeColor}
            strokeWidth={strokeW}
          />
        )}

        {/* Minimalist ribbon */}
        {cakeStyle === "minimalist" && (
          <path
            d="M84 268 C130 278, 270 278, 316 268 L316 278 C270 288, 130 288, 84 278 Z"
            fill="#d6d3d1"
          />
        )}

        {/* Top Tier */}
        <path
          d="M118 140 L118 206 C118 216, 282 216, 282 206 L282 140 Z"
          fill={p.topTier}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />
        <path
          d="M235 140 L235 212 C264 211, 282 209, 282 206 L282 140 Z"
          fill={p.topShade}
          opacity={0.45}
        />
        <ellipse
          cx="200"
          cy="140"
          rx="82"
          ry="13"
          fill={p.topTier}
          stroke={strokeColor}
          strokeWidth={strokeW}
        />

        {/* Top Tier Icing Drip */}
        {cakeStyle !== "minimalist" && (
          <path
            d="M118 140 C118 150, 132 150, 136 164 C140 174, 152 172, 156 158 C160 148, 174 148, 178 166 C182 178, 196 176, 200 158 C204 148, 222 148, 226 164 C230 174, 244 172, 248 156 C252 148, 266 150, 270 160 C274 168, 282 154, 282 140 C282 130, 118 130, 118 140 Z"
            fill={p.icing}
            stroke={strokeColor}
            strokeWidth={strokeW}
          />
        )}

        {/* Style-specific decorations */}
        {cakeStyle === "classic" && (
          <g>
            {/* Rainbow sprinkles */}
            <rect x="135" y="182" width="8" height="3.5" rx="1.5" fill="#f43f5e" transform="rotate(20 135 182)" />
            <rect x="165" y="192" width="8" height="3.5" rx="1.5" fill="#3b82f6" transform="rotate(-15 165 192)" />
            <rect x="225" y="188" width="8" height="3.5" rx="1.5" fill="#10b981" transform="rotate(32 225 188)" />
            <rect x="255" y="180" width="8" height="3.5" rx="1.5" fill="#f59e0b" transform="rotate(-24 255 180)" />
            <rect x="108" y="256" width="9" height="4" rx="2" fill="#8b5cf6" transform="rotate(14 108 256)" />
            <rect x="280" y="254" width="9" height="4" rx="2" fill="#f43f5e" transform="rotate(-25 280 254)" />
            <rect x="130" y="142" width="7" height="3" rx="1.5" fill="#fde047" />
            <rect x="250" y="142" width="7" height="3" rx="1.5" fill="#38bdf8" />
          </g>
        )}

        {cakeStyle === "chocolate" && (
          <g>
            {/* Cocoa curls & gold berries */}
            <circle cx="136" cy="138" r="6" fill="#78350f" />
            <circle cx="264" cy="138" r="6" fill="#78350f" />
            <circle cx="176" cy="144" r="5" fill="#f59e0b" />
            <circle cx="224" cy="144" r="5" fill="#f59e0b" />
            <path d="M110 264 Q125 256 140 264" stroke="#92400e" strokeWidth="3" fill="none" />
            <path d="M260 264 Q275 256 290 264" stroke="#92400e" strokeWidth="3" fill="none" />
          </g>
        )}

        {cakeStyle === "strawberry" && (
          <g>
            {/* Fresh strawberries on top & rim */}
            {[135, 178, 222, 265].map((sx, idx) => (
              <g key={sx} transform={`translate(${sx}, ${idx % 2 === 0 ? 136 : 202})`}>
                <path d="M0 -8 C7 -8, 8 2, 0 8 C-8 2, -7 -8, 0 -8 Z" fill="#e11d48" />
                <path d="M-5 -8 L0 -4 L5 -8 L0 -11 Z" fill="#16a34a" />
                <circle cx="-2" cy="-2" r="0.8" fill="#fef08a" />
                <circle cx="2" cy="1" r="0.8" fill="#fef08a" />
              </g>
            ))}
          </g>
        )}

        {cakeStyle === "luxury-gold" && (
          <g>
            {/* Gold leaf geometric accents & pearls */}
            <polygon points="104,250 116,242 122,258 108,266" fill={`url(#gold-${cakeStyle})`} opacity={0.9} />
            <polygon points="278,244 294,250 288,266 274,256" fill={`url(#gold-${cakeStyle})`} opacity={0.9} />
            {[124, 146, 168, 232, 254, 276].map((px) => (
              <circle key={px} cx={px} cy={208} r="3.5" fill="#fde68a" />
            ))}
          </g>
        )}

        {cakeStyle === "floral" && (
          <g>
            {/* Botanical flowers & leaves */}
            {[
              { x: 112, y: 248, c: "#f472b6" },
              { x: 288, y: 248, c: "#fb7185" },
              { x: 136, y: 196, c: "#c084fc" },
              { x: 264, y: 196, c: "#f472b6" },
            ].map((f, idx) => (
              <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
                <ellipse cx="-8" cy="4" rx="7" ry="3.5" fill="#34d399" transform="rotate(-25)" />
                <ellipse cx="8" cy="4" rx="7" ry="3.5" fill="#10b981" transform="rotate(25)" />
                <circle cx="-5" cy="-3" r="5" fill={f.c} />
                <circle cx="5" cy="-3" r="5" fill={f.c} />
                <circle cx="0" cy="-7" r="5" fill={f.c} />
                <circle cx="0" cy="2" r="5" fill={f.c} />
                <circle cx="0" cy="-2" r="3" fill="#fde047" />
              </g>
            ))}
          </g>
        )}

        {cakeStyle === "cartoon" && (
          <g>
            {/* Comic stars & zig-zag */}
            <polygon
              points="114,244 118,252 127,253 120,259 122,268 114,263 106,268 108,259 101,253 110,252"
              fill="#f43f5e"
              stroke="#1e1b4b"
              strokeWidth="2"
            />
            <polygon
              points="286,244 290,252 299,253 292,259 294,268 286,263 278,268 280,259 273,253 282,252"
              fill="#22c55e"
              stroke="#1e1b4b"
              strokeWidth="2"
            />
          </g>
        )}

        {cakeStyle === "fantasy" && (
          <g>
            {/* Glowing crystals & stars */}
            <polygon points="108,264 114,238 122,264" fill="#67e8f9" opacity={0.85} />
            <polygon points="278,264 286,236 293,264" fill="#e879f9" opacity={0.85} />
            <circle cx="145" cy="186" r="2.5" fill="#fef08a" />
            <circle cx="255" cy="184" r="2.5" fill="#67e8f9" />
            <circle cx="200" cy="198" r="2" fill="#ffffff" />
          </g>
        )}

        {/* Candles */}
        {candlePositions.map((cx, i) => (
          <g key={cx}>
            <rect
              x={cx - 5}
              y={96}
              width="10"
              height="44"
              rx="3"
              fill={p.candleBody}
              stroke={strokeColor}
              strokeWidth={isCartoon ? 2.5 : 0}
            />
            <path
              d={`M${cx - 5} 108 L${cx + 5} 114 M${cx - 5} 122 L${cx + 5} 128`}
              stroke={p.candleStripe}
              strokeWidth="2.5"
            />
            <line x1={cx} y1={96} x2={cx} y2={90} stroke="#334155" strokeWidth="2" />
            <Flame x={cx} y={90} lit={candlesLit} delay={i * 0.25} />
          </g>
        ))}

        {/* Age Topper Badge above candles */}
        <g transform="translate(200, 50)">
          <line x1="0" y1="22" x2="0" y2="88" stroke={p.topperColor} strokeWidth="2.5" opacity={0.75} />
          <circle
            cx="0"
            cy="0"
            r="26"
            fill={p.plaqueBg}
            stroke={p.topperColor}
            strokeWidth="3"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            fill={p.topperColor}
            fontSize={age >= 100 ? "17" : "21"}
            fontWeight="800"
            fontFamily="var(--font-serif), Georgia, serif"
          >
            {age}
          </text>
        </g>

        {/* Recipient Name Plaque integrated naturally onto bottom tier */}
        {!compact ? (
          <g transform="translate(200, 257)">
            <rect
              x="-72"
              y="-19"
              width="144"
              height="38"
              rx="19"
              fill={p.plaqueBg}
              stroke={p.plaqueBorder}
              strokeWidth="2.5"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fill={p.plaqueText}
              fontSize={truncatedName.length > 10 ? "13.5" : "16"}
              fontWeight="700"
              fontFamily="var(--font-serif), Georgia, serif"
            >
              {truncatedName}
            </text>
          </g>
        ) : (
          <g transform="translate(200, 257)">
            <rect
              x="-58"
              y="-16"
              width="116"
              height="32"
              rx="16"
              fill={p.plaqueBg}
              stroke={p.plaqueBorder}
              strokeWidth="2"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fill={p.plaqueText}
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-serif), Georgia, serif"
            >
              {truncatedName}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
