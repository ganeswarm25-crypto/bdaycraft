import React from "react";
import Link from "next/link";
import { Cake, Sparkles } from "lucide-react";

export default function BirthdayNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFBF7] px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <Cake className="h-8 w-8" />
      </div>
      <h1 className="mt-5 font-serif text-3xl font-bold text-[#1F1726]">
        Birthday Surprise Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        This birthday website link may have expired, been removed by its creator,
        or the URL might have a typo.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-md"
        >
          <Sparkles className="h-4 w-4" />
          <span>Create a Birthday Website</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
