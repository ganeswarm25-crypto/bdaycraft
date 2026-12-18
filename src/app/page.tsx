import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cake,
  Heart,
  Image as ImageIcon,
  Link2,
  Palette,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { LandingPreview } from "@/components/LandingPreview";
import { BirthdayCakeVisual } from "@/components/BirthdayCakeVisual";

const FEATURES = [
  {
    icon: Cake,
    title: "8 Bespoke Birthday Cakes",
    description:
      "From Classic Vanilla and Rich Chocolate to Luxury 24K Gold and Fantasy Cosmic—each cake features the recipient's name and age.",
  },
  {
    icon: Palette,
    title: "8 Atmospheric Themes",
    description:
      "Set the tone with Romantic Pink, Starry Sky, Golden Celebration, Floral Garden, Colorful Party, and more.",
  },
  {
    icon: Wand2,
    title: "6 Photo Reveal Animations",
    description:
      "Upload optional memories and showcase them in a Polaroid Gallery, 3D Rotating Cards, Cinematic Reveal, or Floating Slideshow.",
  },
  {
    icon: Link2,
    title: "Unique Shareable URLs",
    description:
      "Every creation gets a dedicated public link (like /birthday/rahul-abc123) that opens instantly with no login needed.",
  },
  {
    icon: ImageIcon,
    title: "Flexible With or Without Photos",
    description:
      "Have photos? Unlock Scene 2 animations. Prefer just a cake & heartfelt note? We automatically craft a complete greeting finale.",
  },
  {
    icon: ShieldCheck,
    title: "Private Creator Dashboard",
    description:
      "Edit details, swap cakes or backgrounds, manage uploaded photos, preview changes, and copy your link anytime.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF7] text-[#1F1726]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
          {/* Soft ambient glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-rose-200/50 via-amber-100/50 to-pink-200/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 shadow-xs backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>No-Code Personalized Birthday Builder</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#1F1726] sm:text-5xl lg:text-6xl">
                Create a Birthday Surprise They&apos;ll Never Forget.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 lg:mx-0 sm:text-lg">
                BdayCraft lets you design a personal, interactive birthday
                website for friends, partners, and family in minutes—complete
                with custom cakes, dreamy atmospheres, candle wishes, and
                animated photo memories shared via one private link.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
                <Link
                  href="/create"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-rose-500/25 transition hover:scale-[1.02] hover:from-rose-500 hover:to-pink-500 sm:w-auto"
                >
                  <span>Create Birthday Website</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/birthday/maya-demo25"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-700 shadow-xs transition hover:border-rose-300 hover:text-rose-600 sm:w-auto"
                >
                  <span>View Live Example</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="h-4 w-4 text-rose-500" /> Ready in 2 minutes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cake className="h-4 w-4 text-amber-500" /> 8 Cakes & 8 Themes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Link2 className="h-4 w-4 text-violet-500" /> Instant Shareable URL
                </span>
              </div>
            </div>

            {/* Hero Visual Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-[2.25rem] border border-rose-200/70 bg-gradient-to-b from-rose-50 via-white to-amber-50/70 p-6 text-center shadow-2xl shadow-rose-950/10">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-rose-700">
                  <Sparkles className="h-3 w-3" /> Interactive Cake Scene
                </div>
                <h2 className="mt-3 font-serif text-2xl font-bold text-[#1F1726]">
                  Happy 21st, Rahul!
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  “Captain Sunshine” • Luxury Golden Cake
                </p>
                <div className="mx-auto mt-2 w-64">
                  <BirthdayCakeVisual
                    cakeStyle="luxury-gold"
                    recipientName="Rahul"
                    age={21}
                  />
                </div>
                <div className="mt-2 rounded-2xl border border-amber-200/70 bg-white/90 px-4 py-3 text-xs font-medium text-slate-600 shadow-xs">
                  “Wishing you a year full of wild adventures and golden
                  moments!”
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURE SHOWCASE */}
        <section
          id="features"
          className="border-t border-rose-100 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-600">
                Thoughtful Craft, Zero Code
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1F1726] sm:text-4xl">
                Everything You Need to Craft a Personal Celebration
              </h2>
              <p className="mt-3 text-base text-slate-600">
                A simple step-by-step builder designed for meaningful moments—not
                generic templates or noisy social feeds.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-3xl border border-rose-100/80 bg-[#FFFBF7] p-7 transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl hover:shadow-rose-950/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-bold text-[#1F1726]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXAMPLE BIRTHDAY WEBSITE PREVIEW */}
        <section id="preview" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-600">
                  See It In Action
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#1F1726] sm:text-4xl">
                  Example Birthday Website Preview
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                  Switch between Scene 1 (Birthday Cake) and Scene 2 (Photo
                  Experience), or launch the full interactive surprise.
                </p>
              </div>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-slate-800"
              >
                <span>Build Yours Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <LandingPreview />
          </div>
        </section>

        {/* FINAL CTA BANNER */}
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-[#1F1726] via-[#3B173B] to-[#581C3C] p-10 text-center text-white shadow-2xl sm:p-14">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Ready to Make Someone&apos;s Birthday Unforgettable?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/90 sm:text-base">
              Pick their favorite cake, match the mood, optionally add cherished
              photos, and share a link made just for them.
            </p>
            <div className="mt-7">
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-rose-700 shadow-lg transition hover:scale-[1.03]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Create Birthday Website</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-rose-100 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white">
              <Cake className="h-4 w-4" />
            </span>
            <span className="font-serif text-lg font-bold text-[#1F1726]">
              BdayCraft
            </span>
            <span className="text-xs text-slate-400">
              • Personalized Birthday Website Builder
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold sm:text-sm">
            <Link href="/create" className="hover:text-rose-600">
              Create Website
            </Link>
            <Link href="/dashboard" className="hover:text-rose-600">
              Creator Dashboard
            </Link>
            <Link href="/birthday/maya-demo25" className="hover:text-rose-600">
              Live Example
            </Link>
            <Link href="/auth" className="hover:text-rose-600">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
