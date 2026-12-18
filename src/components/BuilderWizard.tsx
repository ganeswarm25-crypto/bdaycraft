"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Check,
  Copy,
  ExternalLink,
  Eye,
  ImagePlus,
  LayoutDashboard,
  Loader2,
  Palette,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  UserCheck,
  Wand2,
  X,
} from "lucide-react";
import {
  BACKGROUNDS,
  CAKES,
  PHOTO_ANIMATIONS,
  getBackgroundMeta,
  getCakeMeta,
} from "@/lib/catalog";
import type {
  BackgroundId,
  BirthdayPhoto,
  BirthdayProject,
  CakeId,
  PhotoAnimationId,
  UserPublic,
} from "@/lib/types";
import { BirthdayCakeVisual } from "./BirthdayCakeVisual";
import { BackgroundStage } from "./BackgroundStage";
import { PhotoExperience } from "./PhotoExperience";
import { BirthdayExperience } from "./BirthdayExperience";
import { AuthCard } from "./AuthCard";

interface DraftPhoto extends BirthdayPhoto {
  pendingFile?: File;
}

interface BuilderWizardProps {
  mode: "create" | "edit";
  initialProject?: BirthdayProject;
  initialUser?: UserPublic | null;
}

export function BuilderWizard({
  mode,
  initialProject,
  initialUser,
}: BuilderWizardProps) {
  const [user, setUser] = useState<UserPublic | null>(initialUser ?? null);
  const [step, setStep] = useState<number>(1);

  // Step 1 fields
  const [recipientName, setRecipientName] = useState(
    initialProject?.recipientName ?? ""
  );
  const [ageInput, setAgeInput] = useState<string>(
    initialProject ? String(initialProject.age) : "25"
  );
  const [nicknames, setNicknames] = useState<string[]>(
    initialProject?.nicknames ?? []
  );
  const [nicknameDraft, setNicknameDraft] = useState("");
  const [message, setMessage] = useState(initialProject?.message ?? "");
  const [photos, setPhotos] = useState<DraftPhoto[]>(
    initialProject?.photos ?? []
  );

  // Step 2-4 fields
  const [cakeStyle, setCakeStyle] = useState<CakeId>(
    initialProject?.cakeStyle ?? "classic"
  );
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundId>(
    initialProject?.backgroundTheme ?? "romantic-pink"
  );
  const [photoAnimation, setPhotoAnimation] = useState<PhotoAnimationId>(
    initialProject?.photoAnimation ?? "polaroid-gallery"
  );

  // UI state
  const [uploadingCount, setUploadingCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [publishedProject, setPublishedProject] =
    useState<BirthdayProject | null>(null);
  const [copied, setCopied] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [previewScene, setPreviewScene] = useState<"cake" | "photos">("cake");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialUser !== undefined) return;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => setUser(data.user ?? null))
      .catch(() => {});
  }, [initialUser]);

  const hasPhotos = photos.length > 0;
  const totalSteps = hasPhotos ? 4 : 3;
  const activeStep = !hasPhotos && step > 3 ? 3 : step;

  const parsedAge = Math.min(
    150,
    Math.max(1, Number.parseInt(ageInput, 10) || 1)
  );

  const stepsMeta = [
    { num: 1, label: "Details", icon: UserCheck },
    { num: 2, label: "Cake", icon: Cake },
    { num: 3, label: "Background", icon: Palette },
    ...(hasPhotos ? [{ num: 4, label: "Animations", icon: Wand2 }] : []),
  ];

  const handleAddNickname = () => {
    const parts = nicknameDraft
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length <= 32);
    if (parts.length === 0) return;

    setNicknames((prev) => {
      const merged = [...prev];
      for (const p of parts) {
        if (!merged.includes(p) && merged.length < 10) {
          merged.push(p);
        }
      }
      return merged;
    });
    setNicknameDraft("");
  };

  const removeNickname = (nick: string) => {
    setNicknames((prev) => prev.filter((n) => n !== nick));
  };

  const uploadSingleFile = async (file: File): Promise<BirthdayPhoto> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error ?? "Failed to upload photo");
    }
    return {
      id: data.id,
      url: data.url,
      caption: "",
    };
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const remainingSlots = 12 - photos.length;
    if (remainingSlots <= 0) {
      setError("You can add up to 12 photos per birthday website.");
      return;
    }

    const files = Array.from(fileList).slice(0, remainingSlots);
    const validFiles = files.filter((f) => {
      if (!f.type.startsWith("image/")) {
        setError("Only image files (JPG, PNG, WebP, GIF) are allowed.");
        return false;
      }
      if (f.size > 8 * 1024 * 1024) {
        setError("Each photo must be under 8 MB.");
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const firePhotoSparkle = () => {
      try {
        confetti({
          particleCount: 36,
          spread: 55,
          origin: { y: 0.72 },
          colors: ["#f43f5e", "#f59e0b", "#ec4899", "#8b5cf6"],
        });
      } catch {
        // Ignore in headless/non-canvas contexts
      }
    };

    if (user) {
      setUploadingCount((c) => c + validFiles.length);
      let uploadedAny = false;
      for (const file of validFiles) {
        try {
          const uploaded = await uploadSingleFile(file);
          setPhotos((prev) => [...prev, uploaded]);
          uploadedAny = true;
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Could not upload image"
          );
        } finally {
          setUploadingCount((c) => Math.max(0, c - 1));
        }
      }
      if (uploadedAny) firePhotoSparkle();
    } else {
      // Hold local preview until sign-in/publish
      const localDrafts: DraftPhoto[] = validFiles.map((file) => ({
        id: `local-${crypto.randomUUID()}`,
        url: URL.createObjectURL(file),
        caption: "",
        pendingFile: file,
      }));
      setPhotos((prev) => [...prev, ...localDrafts]);
      firePhotoSparkle();
    }
  };

  const updatePhotoCaption = (id: string, caption: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caption } : p))
    );
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const validateStep1 = (): boolean => {
    if (!recipientName.trim()) {
      setError("Please enter the birthday person's name.");
      return false;
    }
    const ageNum = Number.parseInt(ageInput, 10);
    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 150) {
      setError("Please enter a valid age between 1 and 150.");
      return false;
    }
    setError(null);
    return true;
  };

  const goNext = () => {
    if (step === 1 && !validateStep1()) return;
    setError(null);
    setStep((s) => Math.min(totalSteps, ( !hasPhotos && s > 3 ? 3 : s ) + 1));
  };

  const goBack = () => {
    setError(null);
    setStep((s) => Math.max(1, ( !hasPhotos && s > 3 ? 3 : s ) - 1));
  };

  const performSave = async (activeUser: UserPublic | null) => {
    if (!validateStep1()) {
      setStep(1);
      return;
    }

    if (!activeUser) {
      setShowAuthModal(true);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      // Upload any pending local photos first
      const finalPhotos: BirthdayPhoto[] = [];
      for (const item of photos) {
        if (item.pendingFile) {
          const uploaded = await uploadSingleFile(item.pendingFile);
          finalPhotos.push({
            id: uploaded.id,
            url: uploaded.url,
            caption: item.caption.trim(),
          });
        } else {
          finalPhotos.push({
            id: item.id,
            url: item.url,
            caption: item.caption.trim(),
          });
        }
      }

      const payload = {
        recipientName: recipientName.trim(),
        age: parsedAge,
        nicknames,
        message: message.trim(),
        cakeStyle,
        backgroundTheme,
        photoAnimation: finalPhotos.length > 0 ? photoAnimation : null,
        photos: finalPhotos,
      };

      const url =
        mode === "edit" && initialProject
          ? `/api/projects/${initialProject.id}`
          : "/api/projects";
      const method = mode === "edit" ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save birthday website.");
        setSaving(false);
        return;
      }

      setPhotos(data.project.photos);
      setPublishedProject(data.project);
      setSaving(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error while saving"
      );
      setSaving(false);
    }
  };

  const shareUrl = publishedProject
    ? typeof window !== "undefined"
      ? `${window.location.origin}/birthday/${publishedProject.slug}`
      : `/birthday/${publishedProject.slug}`
    : "";

  const handleCopyShareUrl = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const bgMeta = getBackgroundMeta(backgroundTheme);
  const cakeMeta = getCakeMeta(cakeStyle);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Progress Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-700">
            <Sparkles className="h-3.5 w-3.5" />
            {mode === "edit" ? "Edit Birthday Website" : "Birthday Website Builder"}
          </span>
          <h1 className="mt-2 font-serif text-2xl font-bold text-[#1F1726] sm:text-3xl">
            {mode === "edit"
              ? `Updating ${initialProject?.recipientName}'s Surprise`
              : "Craft a Personalized Birthday Surprise"}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowFullPreview(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-rose-300 hover:text-rose-600"
        >
          <Eye className="h-4 w-4" />
          <span>Full Live Preview</span>
        </button>
      </div>

      {/* Stepper Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-rose-100 bg-white p-2.5 shadow-xs">
        {stepsMeta.map((item) => {
          const Icon = item.icon;
          const isCurrent = activeStep === item.num;
          const isDone = activeStep > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num > 1 && !validateStep1()) return;
                setStep(item.num);
              }}
              className={`flex flex-1 min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition sm:text-sm ${
                isCurrent
                  ? "bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-500/20"
                  : isDone
                  ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                  isCurrent
                    ? "bg-white/20 text-white"
                    : isDone
                    ? "bg-rose-200 text-rose-800"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" /> : item.num}
              </span>
              <Icon className="hidden h-4 w-4 sm:inline" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Active Step Controls */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-rose-100 bg-white p-6 shadow-xl shadow-rose-950/5 sm:p-8">
            <AnimatePresence mode="wait">
              {/* STEP 1: DETAILS */}
              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#1F1726]">
                      Step 1: Enter Birthday Details
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Tell us who we&apos;re celebrating. Photos and messages are
                      completely optional!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Birthday Person&apos;s Name *
                      </label>
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="e.g. Rahul, Maya, Grandma Clara"
                        maxLength={60}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm font-medium outline-none transition focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Age *
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={150}
                        value={ageInput}
                        onChange={(e) => setAgeInput(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm font-medium outline-none transition focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-100"
                      />
                    </div>
                  </div>

                  {/* Nicknames */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Nickname or Multiple Nicknames
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={nicknameDraft}
                        onChange={(e) => setNicknameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddNickname();
                          }
                        }}
                        placeholder="Type a nickname & press Add (e.g. Sunshine, Champ)"
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-sm outline-none transition focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-100"
                      />
                      <button
                        type="button"
                        onClick={handleAddNickname}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add</span>
                      </button>
                    </div>
                    {nicknames.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {nicknames.map((nick) => (
                          <span
                            key={nick}
                            className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200"
                          >
                            {nick}
                            <button
                              type="button"
                              onClick={() => removeNickname(nick)}
                              className="cursor-pointer rounded-full p-0.5 hover:bg-rose-200"
                              aria-label={`Remove ${nick}`}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Optional Message */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Optional Birthday Message
                    </label>
                    <textarea
                      rows={4}
                      maxLength={1200}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a heartfelt note, inside joke, or birthday wish..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-100"
                    />
                  </div>

                  {/* Optional Photos */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Optional Photos ({photos.length}/12)
                      </label>
                      <span className="text-xs text-slate-400">
                        Skip photos to end with a pure cake & greeting finale
                      </span>
                    </div>

                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFilesSelected(e.dataTransfer.files);
                      }}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/35 px-4 py-7 text-center transition hover:border-rose-400 hover:bg-rose-50/60"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          handleFilesSelected(e.target.files);
                          e.target.value = "";
                        }}
                      />
                      {uploadingCount > 0 ? (
                        <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
                      ) : (
                        <ImagePlus className="h-8 w-8 text-rose-500" />
                      )}
                      <p className="mt-2 text-sm font-semibold text-slate-700">
                        Click or drag photos here to upload
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        PNG, JPG, WebP, or GIF up to 8 MB each (optional)
                      </p>
                    </div>

                    {(photos.length > 0 || uploadingCount > 0) && (
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <AnimatePresence mode="popLayout">
                          {photos.map((photo, idx) => (
                            <motion.div
                              layout
                              key={photo.id}
                              initial={{
                                opacity: 0,
                                scale: 0.72,
                                y: 24,
                                rotate: idx % 2 === 0 ? -4 : 4,
                                filter: "blur(6px)",
                              }}
                              animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                                rotate: 0,
                                filter: "blur(0px)",
                              }}
                              exit={{
                                opacity: 0,
                                scale: 0.78,
                                y: -10,
                                filter: "blur(4px)",
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                              }}
                              className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border border-rose-200/70 bg-gradient-to-br from-white to-rose-50/50 p-2.5 shadow-sm"
                            >
                              <motion.div
                                initial={{ scale: 1.2 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.45, ease: "easeOut" }}
                                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-2 ring-rose-100"
                              >
                                <img
                                  src={photo.url}
                                  alt="Uploaded preview"
                                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                              </motion.div>
                              <div className="flex-1 space-y-1.5">
                                <input
                                  type="text"
                                  value={photo.caption}
                                  onChange={(e) =>
                                    updatePhotoCaption(photo.id, e.target.value)
                                  }
                                  placeholder="Optional caption..."
                                  maxLength={180}
                                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-rose-400"
                                />
                                <button
                                  type="button"
                                  onClick={() => removePhoto(photo.id)}
                                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-800"
                                >
                                  <Trash2 className="h-3 w-3" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </motion.div>
                          ))}

                          {Array.from({ length: uploadingCount }).map((_, i) => (
                            <motion.div
                              key={`uploading-${i}`}
                              initial={{ opacity: 0, scale: 0.88 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.88 }}
                              className="flex items-center gap-3 rounded-2xl border border-dashed border-rose-300 bg-rose-50/60 p-2.5"
                            >
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-500">
                                <Loader2 className="h-5 w-5 animate-spin" />
                              </div>
                              <div className="flex-1 space-y-2">
                                <div className="h-3 w-24 animate-pulse rounded bg-rose-200/70" />
                                <div className="h-2.5 w-16 animate-pulse rounded bg-rose-100" />
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: CAKE GALLERY */}
              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#1F1726]">
                      Step 2: Select a Birthday Cake
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Each cake features{" "}
                      <span className="font-semibold text-rose-600">
                        {recipientName.trim() || "the birthday star"}
                      </span>
                      &apos;s name and age ({parsedAge}) right on the cake scene.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {CAKES.map((cake) => {
                      const selected = cakeStyle === cake.id;
                      return (
                        <button
                          key={cake.id}
                          type="button"
                          onClick={() => setCakeStyle(cake.id)}
                          className={`group relative flex cursor-pointer flex-col items-center rounded-2xl border p-4 text-left transition ${
                            selected
                              ? "border-rose-500 bg-rose-50/50 ring-2 ring-rose-500/30 shadow-md"
                              : "border-slate-200 bg-white hover:border-rose-300 hover:shadow-sm"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                              {cake.badgeText}
                            </span>
                            {selected && (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-white">
                                <Check className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </div>

                          <div className="my-2 w-40">
                            <BirthdayCakeVisual
                              cakeStyle={cake.id}
                              recipientName={recipientName.trim() || "Maya"}
                              age={parsedAge}
                              compact
                            />
                          </div>

                          <div className="w-full text-center">
                            <p className="font-serif text-base font-bold text-[#1F1726]">
                              {cake.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {cake.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: BACKGROUND GALLERY */}
              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#1F1726]">
                      Step 3: Select a Background
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Choose the atmosphere and mood for your birthday surprise.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {BACKGROUNDS.map((bg) => {
                      const selected = backgroundTheme === bg.id;
                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => setBackgroundTheme(bg.id)}
                          className={`group cursor-pointer overflow-hidden rounded-2xl border text-left transition ${
                            selected
                              ? "border-rose-500 ring-2 ring-rose-500/30 shadow-md"
                              : "border-slate-200 hover:border-rose-300"
                          }`}
                        >
                          <BackgroundStage
                            themeId={bg.id}
                            compact
                            className="h-32 p-4"
                          >
                            <div className="flex h-full flex-col justify-between">
                              <div className="flex items-center justify-between">
                                <span
                                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-md"
                                  style={{ backgroundColor: bg.cardBg }}
                                >
                                  {bg.isDark ? "Evening" : "Daylight"}
                                </span>
                                {selected && (
                                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-white shadow-sm">
                                    <Check className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                              <div>
                                <p className="font-serif text-lg font-bold">
                                  {bg.name}
                                </p>
                              </div>
                            </div>
                          </BackgroundStage>
                          <div className="bg-white p-3">
                            <p className="text-xs text-slate-600">
                              {bg.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: PHOTO ANIMATIONS (ONLY WHEN PHOTOS EXIST) */}
              {activeStep === 4 && hasPhotos && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#1F1726]">
                      Step 4: Photo Animation Selection
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Click any style below to preview your {photos.length}{" "}
                      uploaded photo{photos.length > 1 ? "s" : ""} live before
                      generating!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PHOTO_ANIMATIONS.map((anim) => {
                      const selected = photoAnimation === anim.id;
                      return (
                        <button
                          key={anim.id}
                          type="button"
                          onClick={() => {
                            setPhotoAnimation(anim.id);
                            setReplayKey((k) => k + 1);
                          }}
                          className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                            selected
                              ? "border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/25 shadow-sm"
                              : "border-slate-200 bg-white hover:border-rose-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-serif text-base font-bold text-[#1F1726]">
                              {anim.name}
                            </p>
                            {selected && (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-600 text-white">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {anim.tagline}
                          </p>
                          <span className="mt-2 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            Best for: {anim.bestFor}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Animation Sandbox Preview */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Live Animation Preview
                      </p>
                      <button
                        type="button"
                        onClick={() => setReplayKey((k) => k + 1)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Replay Animation</span>
                      </button>
                    </div>
                    <BackgroundStage
                      themeId={backgroundTheme}
                      className="rounded-3xl border border-slate-200 p-5"
                    >
                      <PhotoExperience
                        photos={photos}
                        animation={photoAnimation}
                        isDarkBackground={bgMeta.isDark}
                        compact
                        replayKey={replayKey}
                      />
                    </BackgroundStage>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}

            {/* Wizard Footer Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={activeStep === 1}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              {activeStep < totalSteps ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-slate-800"
                >
                  <span>
                    {activeStep === 3 && !hasPhotos
                      ? "Review & Generate"
                      : "Continue"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving || uploadingCount > 0}
                  onClick={() => performSave(user)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition hover:scale-[1.02] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {mode === "edit"
                      ? "Save Changes"
                      : "Generate Birthday Website"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sticky Live Stage Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-3xl border border-rose-100 bg-white p-4 shadow-xl shadow-rose-950/5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Live Scene Preview
                  </span>
                </div>
                {hasPhotos ? (
                  <div className="flex items-center gap-1 rounded-full bg-slate-100 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setPreviewScene("cake")}
                      className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
                        previewScene === "cake"
                          ? "bg-white text-rose-600 shadow-2xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Cake
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewScene("photos");
                        setReplayKey((k) => k + 1);
                      }}
                      className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
                        previewScene === "photos"
                          ? "bg-white text-rose-600 shadow-2xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Photos ({photos.length})
                    </button>
                  </div>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    {cakeMeta.name} • {bgMeta.name}
                  </span>
                )}
              </div>

              <BackgroundStage
                themeId={backgroundTheme}
                className="rounded-2xl p-6 text-center shadow-inner"
              >
                {previewScene === "photos" && hasPhotos ? (
                  <div className="space-y-4">
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-85"
                      style={{ color: bgMeta.accentHex }}
                    >
                      {
                        PHOTO_ANIMATIONS.find((a) => a.id === photoAnimation)
                          ?.name
                      }
                    </p>
                    <PhotoExperience
                      photos={photos}
                      animation={photoAnimation}
                      isDarkBackground={bgMeta.isDark}
                      compact
                      replayKey={replayKey}
                    />
                  </div>
                ) : (
                  <>
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80"
                      style={{ color: bgMeta.accentHex }}
                    >
                      Turning {parsedAge}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                      Happy Birthday, {recipientName.trim() || "Friend"}!
                    </h3>

                    {nicknames.length > 0 && (
                      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                        {nicknames.slice(0, 4).map((n) => (
                          <span
                            key={n}
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md"
                            style={{ backgroundColor: bgMeta.cardBg }}
                          >
                            “{n}”
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mx-auto mt-3 max-w-[240px]">
                      <BirthdayCakeVisual
                        cakeStyle={cakeStyle}
                        recipientName={recipientName.trim() || "Friend"}
                        age={parsedAge}
                      />
                    </div>

                    {message.trim() && (
                      <p
                        className="mt-3 line-clamp-3 rounded-xl p-3 text-xs leading-relaxed backdrop-blur-md"
                        style={{ backgroundColor: bgMeta.cardBg }}
                      >
                        {message}
                      </p>
                    )}

                    {hasPhotos && (
                      <div className="mt-4 flex flex-col items-center gap-2">
                        <div className="flex items-center justify-center -space-x-3 py-1">
                          <AnimatePresence>
                            {photos.slice(0, 4).map((photo, idx) => (
                              <motion.div
                                key={photo.id}
                                initial={{
                                  opacity: 0,
                                  scale: 0.4,
                                  y: 20,
                                  rotate: -18,
                                }}
                                animate={{
                                  opacity: 1,
                                  scale: 1,
                                  y: [0, idx % 2 === 0 ? -4 : 4, 0],
                                  rotate: (idx - 1.5) * 6,
                                }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                transition={{
                                  opacity: { duration: 0.3 },
                                  scale: {
                                    type: "spring",
                                    stiffness: 240,
                                    damping: 16,
                                  },
                                  y: {
                                    duration: 3 + idx * 0.4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  },
                                }}
                                className="h-14 w-14 overflow-hidden rounded-xl border-2 border-white bg-white shadow-lg"
                              >
                                <img
                                  src={photo.url}
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewScene("photos");
                            setReplayKey((k) => k + 1);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md transition hover:scale-105"
                          style={{ backgroundColor: bgMeta.cardBg }}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>
                            Preview {photos.length} animated photo
                            {photos.length > 1 ? "s" : ""} →
                          </span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </BackgroundStage>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <button
                  type="button"
                  onClick={() => setShowFullPreview(true)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Open Interactive Preview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Interactive Preview Modal */}
      <AnimatePresence>
        {showFullPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-3 flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md">
                <span className="text-sm font-bold text-slate-800">
                  Interactive Preview — This is how the birthday person will
                  experience it
                </span>
                <button
                  type="button"
                  onClick={() => setShowFullPreview(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Close Preview</span>
                </button>
              </div>
              <BirthdayExperience
                isPreview
                data={{
                  recipientName: recipientName.trim() || "Friend",
                  age: parsedAge,
                  nicknames,
                  message,
                  cakeStyle,
                  backgroundTheme,
                  photoAnimation: hasPhotos ? photoAnimation : null,
                  photos,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline Auth Modal when publishing unauthenticated */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <div className="relative w-full max-w-md">
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <AuthCard
                defaultMode="register"
                title="Save & Publish Your Website"
                subtitle="Sign up or sign in in seconds to get your unique shareable URL and dashboard access."
                onSuccess={(loggedInUser) => {
                  setUser(loggedInUser);
                  setShowAuthModal(false);
                  performSave(loggedInUser);
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Published / Saved Success Modal */}
      <AnimatePresence>
        {publishedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-lg rounded-3xl border border-rose-100 bg-white p-7 text-center shadow-2xl sm:p-8"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-lg">
                <Sparkles className="h-7 w-7" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1F1726]">
                {mode === "edit"
                  ? "Birthday Website Updated!"
                  : "Your Birthday Website Is Live!"}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Share this unique link with{" "}
                <span className="font-semibold text-rose-600">
                  {publishedProject.recipientName}
                </span>
                . Anyone with the URL can view it immediately without signing
                in.
              </p>

              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 bg-transparent px-2 text-xs font-medium text-slate-700 outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/birthday/${publishedProject.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:from-rose-500 hover:to-pink-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Birthday Website</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Go to Dashboard</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
