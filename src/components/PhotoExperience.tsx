"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import type { BirthdayPhoto, PhotoAnimationId } from "@/lib/types";

interface PhotoExperienceProps {
  photos: BirthdayPhoto[];
  animation: PhotoAnimationId;
  isDarkBackground?: boolean;
  compact?: boolean;
  replayKey?: number;
}

const POLAROID_TILTS = [-4, 3, -2.5, 4.5, -3.5, 2.5];
const SCATTER_OFFSETS = [
  { rotate: -9, x: -8, y: 6 },
  { rotate: 6, x: 10, y: -10 },
  { rotate: -5, x: 4, y: 12 },
  { rotate: 8, x: -10, y: -4 },
  { rotate: -7, x: 8, y: 8 },
  { rotate: 4, x: -6, y: -8 },
];

export function PhotoExperience({
  photos,
  animation,
  isDarkBackground = false,
  compact = false,
  replayKey = 0,
}: PhotoExperienceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<BirthdayPhoto | null>(
    null
  );
  const [focusedScatter, setFocusedScatter] = useState<string | null>(null);

  const safeIndex = photos.length > 0 ? activeIndex % photos.length : 0;

  useEffect(() => {
    if (
      photos.length <= 1 ||
      (animation !== "fade-slideshow" &&
        animation !== "cinematic-reveal" &&
        animation !== "3d-rotating")
    ) {
      return;
    }
    const interval = setInterval(
      () => {
        setActiveIndex((prev) => (prev + 1) % photos.length);
      },
      animation === "cinematic-reveal" ? 4200 : 3500
    );
    return () => clearInterval(interval);
  }, [animation, photos.length]);

  if (photos.length === 0) return null;

  const captionBg = isDarkBackground
    ? "bg-white/10 text-white border-white/15"
    : "bg-white/85 text-slate-800 border-slate-200/70";

  const openLightbox = (photo: BirthdayPhoto) => {
    if (!compact) setLightboxPhoto(photo);
  };

  return (
    <div key={`${animation}-${replayKey}`} className="w-full">
      {/* 1. Fade-in Slideshow */}
      {animation === "fade-slideshow" && (
        <div className="mx-auto max-w-3xl">
          <div
            className={`relative overflow-hidden rounded-3xl border shadow-2xl ${
              compact ? "aspect-[16/10]" : "aspect-[4/3] sm:aspect-[16/10]"
            } ${isDarkBackground ? "border-white/20 bg-black/30" : "border-white bg-white/80"}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={photos[safeIndex]?.id ?? safeIndex}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="relative h-full w-full cursor-pointer"
                onClick={() =>
                  photos[safeIndex] && openLightbox(photos[safeIndex])
                }
              >
                <img
                  src={photos[safeIndex]?.url}
                  alt={photos[safeIndex]?.caption || "Birthday memory"}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-white">
                  {photos[safeIndex]?.caption && (
                    <p className="font-serif text-lg sm:text-xl">
                      {photos[safeIndex].caption}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + photos.length) % photos.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-md transition hover:bg-black/65"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % photos.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-md transition hover:bg-black/65"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {photos.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              {photos.map((photo, i) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === safeIndex
                      ? "w-8 bg-rose-500"
                      : "w-2.5 bg-current opacity-30 hover:opacity-60"
                  }`}
                  aria-label={`View photo ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Floating Photo Cards */}
      {animation === "floating-cards" && (
        <div
          className={`grid gap-6 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                y: [0, i % 2 === 0 ? -10 : 10, 0],
              }}
              transition={{
                y: {
                  duration: 4 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                },
                opacity: { duration: 0.6, delay: i * 0.1 },
              }}
              whileHover={{ scale: 1.03, y: -6 }}
              onClick={() => openLightbox(photo)}
              className={`cursor-pointer overflow-hidden rounded-3xl border p-3 shadow-xl backdrop-blur-md transition ${captionBg}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={photo.url}
                  alt={photo.caption || "Birthday memory"}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              {photo.caption && (
                <p className="mt-3 px-1 text-center text-sm font-medium">
                  {photo.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* 3. Polaroid Gallery */}
      {animation === "polaroid-gallery" && (
        <div
          className={`grid gap-7 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => {
            const tilt = POLAROID_TILTS[i % POLAROID_TILTS.length];
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.88, rotate: tilt * 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                onClick={() => openLightbox(photo)}
                className="cursor-pointer rounded-sm bg-white p-3.5 pb-6 text-slate-800 shadow-[0_18px_38px_rgba(15,23,42,0.22)] ring-1 ring-black/5"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={photo.url}
                    alt={photo.caption || "Polaroid memory"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 min-h-[1.75rem] text-center font-[family-name:var(--font-hand)] text-xl leading-snug text-slate-700">
                  {photo.caption || "Best moments"}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 4. Cinematic Photo Reveal */}
      {animation === "cinematic-reveal" && (
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
            <div className={compact ? "aspect-[16/10]" : "aspect-[16/9]"}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={photos[safeIndex]?.id ?? safeIndex}
                  initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.4 }}
                  animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
                  exit={{ clipPath: "inset(0 0% 0 100%)", opacity: 0.2 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full cursor-pointer"
                  onClick={() =>
                    photos[safeIndex] && openLightbox(photos[safeIndex])
                  }
                >
                  <motion.img
                    src={photos[safeIndex]?.url}
                    alt={photos[safeIndex]?.caption || "Cinematic memory"}
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1.0 }}
                    transition={{ duration: 4.2, ease: "easeOut" }}
                    className="h-full w-full object-cover"
                  />
                  {/* Subtle cinema letterbox vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="mb-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-amber-300">
                        <Sparkles className="h-3 w-3" /> Scene {safeIndex + 1}{" "}
                        of {photos.length}
                      </span>
                      {photos[safeIndex]?.caption && (
                        <p className="font-serif text-xl sm:text-2xl">
                          {photos[safeIndex].caption}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {photos.length > 1 && (
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              {photos.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition ${
                    idx === safeIndex
                      ? "border-amber-400 scale-105 shadow-lg"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={p.url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. 3D Rotating Photo Cards */}
      {animation === "3d-rotating" && (
        <div className="mx-auto max-w-4xl" style={{ perspective: "1200px" }}>
          <div className="flex flex-col items-center">
            <div
              className={`relative flex w-full items-center justify-center ${
                compact ? "h-64" : "h-80 sm:h-96"
              }`}
            >
              {photos.map((photo, i) => {
                const total = photos.length;
                let offset = i - safeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;
                const isCenter = offset === 0;
                const abs = Math.abs(offset);

                return (
                  <motion.div
                    key={photo.id}
                    onClick={() =>
                      isCenter ? openLightbox(photo) : setActiveIndex(i)
                    }
                    animate={{
                      x: offset * (compact ? 95 : 155),
                      scale: isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14),
                      rotateY: offset * -24,
                      zIndex: 20 - abs,
                      opacity: abs > 2 ? 0 : 1 - abs * 0.22,
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className={`absolute cursor-pointer overflow-hidden rounded-3xl border shadow-2xl ${
                      compact ? "w-52" : "w-64 sm:w-80"
                    } ${captionBg}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.caption || "3D memory card"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {photo.caption && (
                      <p className="truncate px-4 py-3 text-center text-sm font-medium">
                        {photo.caption}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {photos.length > 1 && (
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + photos.length) % photos.length
                    )
                  }
                  className="rounded-full border border-current/20 px-4 py-1.5 text-sm font-medium transition hover:bg-white/15"
                >
                  Prev
                </button>
                <span className="text-xs opacity-75">
                  {safeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % photos.length)
                  }
                  className="rounded-full border border-current/20 px-4 py-1.5 text-sm font-medium transition hover:bg-white/15"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. Scattered Photo Animation */}
      {animation === "scattered-photos" && (
        <div
          className={`grid gap-8 py-4 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => {
            const scatter = SCATTER_OFFSETS[i % SCATTER_OFFSETS.length];
            const isFocused = focusedScatter === photo.id;
            return (
              <motion.div
                key={photo.id}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  rotate: scatter.rotate * 2,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: isFocused ? 0 : scatter.rotate,
                  x: isFocused ? 0 : scatter.x,
                  y: isFocused ? -8 : scatter.y,
                }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ rotate: 0, scale: 1.06, x: 0, y: -8, zIndex: 20 }}
                transition={{ type: "spring", stiffness: 210, damping: 18 }}
                onMouseEnter={() => setFocusedScatter(photo.id)}
                onMouseLeave={() => setFocusedScatter(null)}
                onClick={() => openLightbox(photo)}
                className="relative cursor-pointer rounded-2xl bg-white p-3 pb-4 text-slate-800 shadow-[0_20px_40px_rgba(15,23,42,0.22)] ring-1 ring-black/5"
              >
                {/* Decorative washi tape */}
                <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-2deg] rounded-sm bg-rose-200/80 shadow-xs" />
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={photo.url}
                    alt={photo.caption || "Scattered memory"}
                    className="h-full w-full object-cover"
                  />
                </div>
                {photo.caption && (
                  <p className="mt-2.5 text-center font-[family-name:var(--font-hand)] text-lg text-slate-700">
                    {photo.caption}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 7. Waterfall Cascade */}
      {animation === "cascade-waterfall" && (
        <div
          className={`grid gap-5 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: -60, scale: 0.85, filter: "blur(6px)" }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 190,
                damping: 16,
                delay: i * 0.14,
              }}
              whileHover={{ y: -6, scale: 1.03 }}
              onClick={() => openLightbox(photo)}
              className={`cursor-pointer overflow-hidden rounded-3xl border p-2.5 shadow-xl backdrop-blur-md ${captionBg}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={photo.url}
                  alt={photo.caption || "Waterfall memory"}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              {photo.caption && (
                <p className="mt-2.5 px-2 pb-1 text-center text-sm font-medium">
                  {photo.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* 8. 3D Flip Album */}
      {animation === "flip-album" && (
        <div
          className={`grid gap-6 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
          style={{ perspective: "1100px" }}
        >
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, rotateY: -90, scale: 0.88 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: i * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ rotateY: 6, scale: 1.04 }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => openLightbox(photo)}
              className={`cursor-pointer overflow-hidden rounded-2xl border p-3 shadow-2xl backdrop-blur-md ${captionBg}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={photo.url}
                  alt={photo.caption || "Flip album memory"}
                  className="h-full w-full object-cover"
                />
              </div>
              {photo.caption && (
                <p className="mt-2.5 text-center font-serif text-sm font-semibold">
                  {photo.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* 9. Living Mosaic (Ken Burns) */}
      {animation === "ken-burns-masonry" && (
        <div
          className={`grid gap-4 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
              onClick={() => openLightbox(photo)}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl border shadow-xl ${
                !compact && i === 0 && photos.length >= 3
                  ? "sm:col-span-2 aspect-[16/9]"
                  : "aspect-[4/3]"
              } ${isDarkBackground ? "border-white/20" : "border-white"}`}
            >
              <motion.img
                src={photo.url}
                alt={photo.caption || "Living mosaic memory"}
                animate={{
                  scale: [1, 1.09, 1],
                  x: i % 2 === 0 ? [0, 8, 0] : [0, -8, 0],
                }}
                transition={{
                  duration: 9 + (i % 3) * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
              {photo.caption && (
                <p className="absolute bottom-3.5 left-4 right-4 font-serif text-sm font-medium text-white sm:text-base">
                  {photo.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* 10. Celebration Pop & Burst */}
      {animation === "spiral-burst" && (
        <div
          className={`grid gap-6 ${
            compact
              ? "grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {photos.map((photo, i) => {
            const burstX = i % 2 === 0 ? -45 : 45;
            const burstRotate = i % 2 === 0 ? -14 : 14;
            return (
              <motion.div
                key={photo.id}
                initial={{
                  opacity: 0,
                  scale: 0.25,
                  x: burstX,
                  y: 45,
                  rotate: burstRotate,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 15,
                  delay: i * 0.11,
                }}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 1.5 : -1.5 }}
                onClick={() => openLightbox(photo)}
                className={`relative cursor-pointer overflow-hidden rounded-3xl border p-2.5 shadow-2xl backdrop-blur-md ${captionBg}`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src={photo.url}
                    alt={photo.caption || "Celebration burst memory"}
                    className="h-full w-full object-cover"
                  />
                </div>
                {photo.caption && (
                  <p className="mt-2.5 px-2 pb-1 text-center text-sm font-semibold">
                    {photo.caption}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-3xl bg-slate-950 p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-black"
                aria-label="Close photo"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.caption || "Birthday photo"}
                className="max-h-[76vh] w-full rounded-2xl object-contain"
              />
              {lightboxPhoto.caption && (
                <p className="px-4 py-3 text-center font-serif text-lg text-white">
                  {lightboxPhoto.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
