"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, Image as ImageIcon, Sparkles } from "lucide-react";
import { DEMO_BIRTHDAY_PROJECT } from "@/lib/catalog";
import { BackgroundStage } from "./BackgroundStage";
import { BirthdayCakeVisual } from "./BirthdayCakeVisual";
import { PhotoExperience } from "./PhotoExperience";

export function LandingPreview() {
  const [scene, setScene] = useState<"cake" | "photos">("cake");

  return (
    <div className="overflow-hidden rounded-[2rem] border border-rose-200/80 bg-white p-3 shadow-2xl shadow-rose-950/10 sm:p-5">
      {/* Browser chrome */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-2 rounded-full bg-white px-3 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
            bdaycraft.com/birthday/maya-demo25
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScene("cake")}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
              scene === "cake"
                ? "bg-rose-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            Scene 1: Cake
          </button>
          <button
            type="button"
            onClick={() => setScene("photos")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
              scene === "photos"
                ? "bg-rose-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            <ImageIcon className="h-3 w-3" />
            Scene 2: Photos
          </button>
          <Link
            href="/birthday/maya-demo25"
            className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white transition hover:bg-slate-800"
          >
            <span>Open Full Demo</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Preview Stage */}
      <BackgroundStage
        themeId={DEMO_BIRTHDAY_PROJECT.backgroundTheme}
        className="rounded-2xl p-6 sm:p-10"
      >
        {scene === "cake" ? (
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-rose-700 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Celebrating 25th Birthday
            </span>
            <h3 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
              Happy Birthday, {DEMO_BIRTHDAY_PROJECT.recipientName}!
            </h3>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {DEMO_BIRTHDAY_PROJECT.nicknames.map((nick) => (
                <span
                  key={nick}
                  className="rounded-full bg-white/75 px-3 py-0.5 text-xs font-semibold text-rose-900 backdrop-blur-sm"
                >
                  “{nick}”
                </span>
              ))}
            </div>
            <div className="mt-4 w-64 sm:w-72">
              <BirthdayCakeVisual
                cakeStyle={DEMO_BIRTHDAY_PROJECT.cakeStyle}
                recipientName={DEMO_BIRTHDAY_PROJECT.recipientName}
                age={DEMO_BIRTHDAY_PROJECT.age}
              />
            </div>
            <p className="mt-3 max-w-lg rounded-2xl bg-white/75 p-4 font-serif text-sm leading-relaxed text-rose-950 backdrop-blur-sm sm:text-base">
              {DEMO_BIRTHDAY_PROJECT.message}
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-rose-700">
                Polaroid Gallery Animation
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                Moments Worth Celebrating
              </h3>
            </div>
            <PhotoExperience
              photos={DEMO_BIRTHDAY_PROJECT.photos}
              animation="polaroid-gallery"
              compact
            />
          </div>
        )}
      </BackgroundStage>
    </div>
  );
}
