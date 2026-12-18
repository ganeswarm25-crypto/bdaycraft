"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cake,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { getBackgroundMeta, getCakeMeta } from "@/lib/catalog";
import type { BirthdayProject, UserPublic } from "@/lib/types";
import { BackgroundStage } from "./BackgroundStage";
import { BirthdayCakeVisual } from "./BirthdayCakeVisual";
import { AuthCard } from "./AuthCard";

export function DashboardClient() {
  const [user, setUser] = useState<UserPublic | null>(null);
  const [projects, setProjects] = useState<BirthdayProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BirthdayProject | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      if (!meData.user) {
        return { user: null as UserPublic | null, projects: [] as BirthdayProject[], error: null as string | null };
      }
      const projRes = await fetch("/api/projects");
      if (!projRes.ok) {
        return {
          user: meData.user as UserPublic,
          projects: [] as BirthdayProject[],
          error: "Failed to load your birthday websites",
        };
      }
      const projData = await projRes.json();
      return {
        user: meData.user as UserPublic,
        projects: (projData.projects ?? []) as BirthdayProject[],
        error: null as string | null,
      };
    } catch (err) {
      return {
        user: null as UserPublic | null,
        projects: [] as BirthdayProject[],
        error: err instanceof Error ? err.message : "Failed to load dashboard",
      };
    }
  };

  const loadDashboard = async () => {
    setLoading(true);
    setError(null);
    const result = await fetchDashboardData();
    setUser(result.user);
    setProjects(result.projects);
    setError(result.error);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    fetchDashboardData().then((result) => {
      if (!active) return;
      setUser(result.user);
      setProjects(result.projects);
      setError(result.error);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCopyUrl = async (project: BirthdayProject) => {
    const url = `${window.location.origin}/birthday/${project.slug}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to delete project");
      }
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-14">
        <AuthCard
          defaultMode="login"
          title="Sign In to Your Creator Dashboard"
          subtitle="Manage, edit, preview, and copy links for all your personalized birthday websites."
          onSuccess={() => {
            loadDashboard();
          }}
        />
      </div>
    );
  }

  const totalPhotos = projects.reduce((sum, p) => sum + p.photos.length, 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-700">
            <Sparkles className="h-3.5 w-3.5" />
            Creator Dashboard
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#1F1726] sm:text-4xl">
            Welcome back, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, preview, and share your personalized birthday
            experiences.
          </p>
        </div>

        <Link
          href="/create"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" />
          <span>Create Birthday Website</span>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Created Websites
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#1F1726]">
            {projects.length}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Uploaded Memories
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#1F1726]">
            {totalPhotos}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Public Demo Reference
          </p>
          <Link
            href="/birthday/maya-demo25"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 hover:underline"
          >
            <span>Open Maya&apos;s Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-rose-200 bg-white p-12 text-center shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <Cake className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#1F1726]">
            No birthday websites yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Design your first personalized birthday surprise with a custom cake,
            background mood, and optional animated photo gallery.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-7 py-3 text-sm font-bold text-white shadow-md"
          >
            <Plus className="h-4 w-4" />
            <span>Create Your First Website</span>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const cake = getCakeMeta(project.cakeStyle);
            const bg = getBackgroundMeta(project.backgroundTheme);
            const isCopied = copiedId === project.id;

            return (
              <div
                key={project.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-md shadow-rose-950/5 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                {/* Mini Stage Header */}
                <BackgroundStage
                  themeId={project.backgroundTheme}
                  compact
                  className="p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md"
                        style={{ backgroundColor: bg.cardBg }}
                      >
                        Turning {project.age}
                      </span>
                      <h3 className="mt-1.5 font-serif text-xl font-bold">
                        {project.recipientName}
                      </h3>
                    </div>
                    <div className="w-24 shrink-0">
                      <BirthdayCakeVisual
                        cakeStyle={project.cakeStyle}
                        recipientName={project.recipientName}
                        age={project.age}
                        compact
                      />
                    </div>
                  </div>
                </BackgroundStage>

                {/* Details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                      {cake.name}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                      {bg.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 font-semibold text-rose-700">
                      <ImageIcon className="h-3 w-3" />
                      {project.photos.length} photo
                      {project.photos.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  {project.nicknames.length > 0 && (
                    <p className="mt-3 truncate text-xs text-slate-500">
                      Nicknames: {project.nicknames.join(", ")}
                    </p>
                  )}

                  {/* Unique URL Pill */}
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="truncate font-mono text-xs text-slate-600">
                      /birthday/{project.slug}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(project)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-700 shadow-2xs ring-1 ring-slate-200 transition hover:bg-slate-100"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                    <Link
                      href={`/birthday/${project.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </Link>
                    <Link
                      href={`/edit/${project.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(project)}
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Delete ${project.recipientName}'s website`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
            >
              <h3 className="font-serif text-xl font-bold text-[#1F1726]">
                Delete Birthday Website?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                This will permanently remove{" "}
                <span className="font-semibold text-slate-900">
                  {deleteTarget.recipientName}&apos;s
                </span>{" "}
                birthday website and deactivate its shareable link{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  /birthday/{deleteTarget.slug}
                </code>
                .
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteTarget(null)}
                  className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-60"
                >
                  {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Delete Permanently</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
