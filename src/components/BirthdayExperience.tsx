"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowDown,
  Cake,
  Heart,
  PartyPopper,
  RotateCcw,
  Sparkles,
  Wind,
} from "lucide-react";
import { BackgroundStage } from "./BackgroundStage";
import { BirthdayCakeVisual } from "./BirthdayCakeVisual";
import { PhotoExperience } from "./PhotoExperience";
import { getBackgroundMeta } from "@/lib/catalog";
import type {
  BackgroundId,
  BirthdayPhoto,
  CakeId,
  PhotoAnimationId,
} from "@/lib/types";

export interface BirthdayExperienceData {
  recipientName: string;
  age: number;
  nicknames: string[];
  message: string;
  cakeStyle: CakeId;
  backgroundTheme: BackgroundId;
  photoAnimation: PhotoAnimationId | null;
  photos: BirthdayPhoto[];
}

interface BirthdayExperienceProps {
  data: BirthdayExperienceData;
  isPreview?: boolean;
}

function getOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function BirthdayExperience({
  data,
  isPreview = false,
}: BirthdayExperienceProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const scene2Ref = useRef<HTMLDivElement>(null);

  const bgMeta = getBackgroundMeta(data.backgroundTheme);
  const hasPhotos = data.photos.length > 0;
  const recipient = data.recipientName.trim() || "Friend";

  const fireCelebrationConfetti = () => {
    try {
      confetti({
        particleCount: 85,
        spread: 78,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#f59e0b", "#8b5cf6", "#38bdf8", "#10b981"],
      });
    } catch {
      // Ignore in headless/non-canvas contexts
    }
  };

  const handleBlowCandles = () => {
    if (!candlesLit) {
      setCandlesLit(true);
      return;
    }
    setCandlesLit(false);
    setWishMade(true);
    fireCelebrationConfetti();
  };

  const scrollToScene2 = () => {
    scene2Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <BackgroundStage
      themeId={data.backgroundTheme}
      className={isPreview ? "min-h-[680px] rounded-3xl" : "min-h-screen"}
    >
      {/* Top celebratory bunting / subtle brand pill */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-10">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md"
          style={{
            backgroundColor: bgMeta.cardBg,
            borderColor: bgMeta.isDark
              ? "rgba(255,255,255,0.18)"
              : "rgba(15,23,42,0.08)",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: bgMeta.accentHex }} />
          <span>Special Birthday Edition</span>
        </div>

        {!isPreview && (
          <Link
            href="/"
            className="rounded-full border px-3.5 py-1.5 text-xs font-medium opacity-75 backdrop-blur-md transition hover:opacity-100"
            style={{
              backgroundColor: bgMeta.cardBg,
              borderColor: bgMeta.isDark
                ? "rgba(255,255,255,0.18)"
                : "rgba(15,23,42,0.08)",
            }}
          >
            Crafted on BdayCraft
          </Link>
        )}
      </header>

      {/* SCENE 1: BIRTHDAY CAKE & CELEBRATION */}
      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-8 text-center sm:px-8 sm:pt-12">
        {/* Decorative festive garland icons */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]"
          style={{
            backgroundColor: bgMeta.isDark
              ? "rgba(255,255,255,0.12)"
              : "rgba(255,255,255,0.65)",
            color: bgMeta.accentHex,
          }}
        >
          <PartyPopper className="h-3.5 w-3.5" />
          <span>Celebrating {getOrdinal(data.age)} Birthday</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          Happy Birthday,{" "}
          <span
            className="italic underline decoration-wavy decoration-2 underline-offset-8"
            style={{ textDecorationColor: bgMeta.accentHex }}
          >
            {recipient}
          </span>
          !
        </motion.h1>

        {/* Nicknames */}
        {data.nicknames.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <span
              className="text-xs font-semibold uppercase tracking-widest opacity-70"
              style={{ color: bgMeta.subtextColor }}
            >
              Affectionately known as
            </span>
            {data.nicknames.map((nick) => (
              <span
                key={nick}
                className="rounded-full border px-3.5 py-1 text-sm font-semibold shadow-xs backdrop-blur-md"
                style={{
                  backgroundColor: bgMeta.cardBg,
                  borderColor: bgMeta.isDark
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(15,23,42,0.08)",
                }}
              >
                “{nick}”
              </span>
            ))}
          </motion.div>
        )}

        {/* Centerpiece Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, type: "spring" }}
          className="mt-6 w-full max-w-[360px] sm:max-w-[420px]"
        >
          <BirthdayCakeVisual
            cakeStyle={data.cakeStyle}
            recipientName={recipient}
            age={data.age}
            candlesLit={candlesLit}
          />
        </motion.div>

        {/* Interactive Wish / Blow Candles Control */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={handleBlowCandles}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, ${bgMeta.accentHex}, #e11d48)`,
            }}
          >
            {candlesLit ? (
              <>
                <Wind className="h-4 w-4" />
                Make a Wish & Blow Out Candles
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                Relight the Candles
              </>
            )}
          </button>

          {hasPhotos && (
            <button
              type="button"
              onClick={scrollToScene2}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-md transition hover:scale-[1.03]"
              style={{
                backgroundColor: bgMeta.cardBg,
                borderColor: bgMeta.isDark
                  ? "rgba(255,255,255,0.2)"
                  : "rgba(15,23,42,0.12)",
              }}
            >
              <span>See Photo Memories</span>
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </button>
          )}
        </motion.div>

        <AnimatePresence>
          {wishMade && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm font-medium"
              style={{ color: bgMeta.subtextColor }}
            >
              ✨ Wish sent to the stars! May year {data.age} be your brightest yet.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Personalized Birthday Message Card */}
        {data.message.trim().length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-10 w-full max-w-2xl rounded-3xl border p-6 text-left shadow-xl backdrop-blur-md sm:p-8"
            style={{
              backgroundColor: bgMeta.cardBg,
              borderColor: bgMeta.isDark
                ? "rgba(255,255,255,0.16)"
                : "rgba(15,23,42,0.08)",
            }}
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] opacity-75">
              <Heart className="h-3.5 w-3.5" style={{ color: bgMeta.accentHex }} />
              <span>A Note For You</span>
            </div>
            <p className="whitespace-pre-line font-serif text-lg leading-relaxed sm:text-xl">
              {data.message}
            </p>
          </motion.div>
        )}
      </section>

      {/* SCENE 2: PHOTO EXPERIENCE (ONLY IF PHOTOS WERE UPLOADED) */}
      {hasPhotos ? (
        <section
          ref={scene2Ref}
          className="relative mx-auto max-w-6xl border-t px-4 py-16 sm:px-8 sm:py-24"
          style={{
            borderColor: bgMeta.isDark
              ? "rgba(255,255,255,0.14)"
              : "rgba(15,23,42,0.08)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em]"
              style={{
                backgroundColor: bgMeta.cardBg,
                color: bgMeta.accentHex,
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Captured Memories
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
              Moments Worth Celebrating
            </h2>
            <p
              className="mx-auto mt-2 max-w-xl text-sm sm:text-base"
              style={{ color: bgMeta.subtextColor }}
            >
              Tap any photo to view it closer — made especially for {recipient}&apos;s{" "}
              {getOrdinal(data.age)} birthday.
            </p>
          </motion.div>

          <PhotoExperience
            photos={data.photos}
            animation={data.photoAnimation ?? "polaroid-gallery"}
            isDarkBackground={bgMeta.isDark}
          />
        </section>
      ) : (
        /* Complete personalized birthday greeting finale when no photos were uploaded */
        <section
          className="relative mx-auto max-w-3xl border-t px-4 py-14 text-center sm:px-8"
          style={{
            borderColor: bgMeta.isDark
              ? "rgba(255,255,255,0.14)"
              : "rgba(15,23,42,0.08)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border p-8 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: bgMeta.cardBg,
              borderColor: bgMeta.isDark
                ? "rgba(255,255,255,0.18)"
                : "rgba(15,23,42,0.08)",
            }}
          >
            <Cake
              className="mx-auto mb-3 h-8 w-8"
              style={{ color: bgMeta.accentHex }}
            />
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Cheers to {data.age} Incredible Years, {recipient}!
            </h2>
            <p
              className="mx-auto mt-3 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: bgMeta.subtextColor }}
            >
              Wishing you laughter that echoes, dreams that unfold effortlessly,
              and a year ahead filled with unforgettable joy.
            </p>
            <button
              type="button"
              onClick={fireCelebrationConfetti}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:scale-105"
              style={{ backgroundColor: bgMeta.accentHex }}
            >
              <PartyPopper className="h-4 w-4" />
              Launch Celebration Confetti
            </button>
          </motion.div>
        </section>
      )}

      <footer className="pb-10 pt-4 text-center text-xs opacity-70">
        Made with love using{" "}
        <Link href="/" className="font-semibold underline underline-offset-4">
          BdayCraft
        </Link>
      </footer>
    </BackgroundStage>
  );
}
