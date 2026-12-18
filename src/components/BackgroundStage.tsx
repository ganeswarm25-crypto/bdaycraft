"use client";

import React from "react";
import { getBackgroundMeta } from "@/lib/catalog";
import type { BackgroundId } from "@/lib/types";

interface BackgroundStageProps {
  themeId: BackgroundId;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 11) % 94) + 3,
  top: ((i * 53 + 7) % 88) + 4,
  size: (i % 4) * 4 + 8,
  delay: (i % 6) * 0.65,
}));

export function BackgroundStage({
  themeId,
  children,
  className = "",
  compact = false,
}: BackgroundStageProps) {
  const meta = getBackgroundMeta(themeId);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: meta.previewGradient,
        color: meta.textColor,
      }}
    >
      {/* Decorative theme-specific ambient layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {(themeId === "starry-sky" || themeId === "blue-dreamy-night") &&
          PARTICLES.map((p) => (
            <span
              key={p.id}
              className="animate-twinkle absolute rounded-full bg-white"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: compact ? 2 : (p.id % 3) + 2,
                height: compact ? 2 : (p.id % 3) + 2,
                animationDelay: `${p.delay}s`,
                boxShadow: "0 0 8px rgba(255,255,255,0.8)",
              }}
            />
          ))}

        {themeId === "blue-dreamy-night" && !compact && (
          <div
            className="absolute right-[8%] top-[10%] h-24 w-24 rounded-full opacity-35 blur-[1px]"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #fef9c3, #93c5fd 70%, transparent 100%)",
            }}
          />
        )}

        {(themeId === "romantic-pink" || themeId === "floral-garden") &&
          PARTICLES.slice(0, compact ? 6 : 12).map((p) => (
            <span
              key={p.id}
              className="animate-float-slow absolute rounded-full"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: compact ? p.size * 0.65 : p.size * 1.4,
                height: compact ? p.size * 0.45 : p.size * 0.9,
                animationDelay: `${p.delay}s`,
                background:
                  themeId === "romantic-pink"
                    ? "rgba(244, 63, 94, 0.16)"
                    : "rgba(16, 185, 129, 0.16)",
                borderRadius: "60% 40% 70% 30%",
              }}
            />
          ))}

        {(themeId === "purple-fantasy" || themeId === "golden-celebration") &&
          PARTICLES.slice(0, compact ? 6 : 14).map((p) => (
            <span
              key={p.id}
              className="animate-float-slow absolute rounded-full blur-[1px]"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: compact ? p.size * 0.8 : p.size * 1.6,
                height: compact ? p.size * 0.8 : p.size * 1.6,
                animationDelay: `${p.delay}s`,
                background:
                  themeId === "golden-celebration"
                    ? "radial-gradient(circle, rgba(251,191,36,0.55), transparent 70%)"
                    : "radial-gradient(circle, rgba(192,132,252,0.45), transparent 70%)",
              }}
            />
          ))}

        {themeId === "colorful-party" &&
          PARTICLES.slice(0, compact ? 7 : 15).map((p, idx) => {
            const partyColors = [
              "#f43f5e",
              "#8b5cf6",
              "#0ea5e9",
              "#10b981",
              "#f59e0b",
            ];
            return (
              <span
                key={p.id}
                className="animate-float-slow absolute"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: compact ? 6 : 10,
                  height: compact ? 10 : 18,
                  borderRadius: 4,
                  background: partyColors[idx % partyColors.length],
                  opacity: 0.35,
                  transform: `rotate(${idx * 25}deg)`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            );
          })}

        {themeId === "minimal-elegant" && (
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(28, 25, 23, 0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        )}
      </div>

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
