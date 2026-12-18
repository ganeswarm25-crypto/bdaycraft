"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Cake, LayoutDashboard, LogOut, Sparkles, User } from "lucide-react";
import type { UserPublic } from "@/lib/types";

interface NavbarProps {
  initialUser?: UserPublic | null;
}

export function Navbar({ initialUser }: NavbarProps) {
  const [fetchedUser, setFetchedUser] = useState<UserPublic | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const user = signedOut ? null : initialUser !== undefined ? initialUser : fetchedUser;

  useEffect(() => {
    if (initialUser !== undefined) {
      return;
    }
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (active) {
          setFetchedUser(data.user ?? null);
          setSignedOut(false);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialUser, pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setSignedOut(true);
    setFetchedUser(null);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rose-100/80 bg-[#FFFBF7]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md shadow-rose-500/20 transition group-hover:scale-105">
            <Cake className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-[#1F1726]">
            Bday<span className="text-rose-600">Craft</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <Link href="/#features" className="transition hover:text-rose-600">
            Features
          </Link>
          <Link href="/#preview" className="transition hover:text-rose-600">
            Live Example
          </Link>
          <Link href="/dashboard" className="transition hover:text-rose-600">
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-rose-200 hover:text-rose-600 sm:text-sm"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 sm:text-sm"
                title={`Signed in as ${user.name}`}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-rose-200 hover:text-rose-600 sm:text-sm"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </Link>
          )}

          <Link
            href="/create"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-rose-500/25 transition hover:scale-[1.02] hover:from-rose-500 hover:to-pink-500 sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Create Website</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
