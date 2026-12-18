import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_BIRTHDAY_PROJECT } from "@/lib/catalog";
import { getProjectBySlug } from "@/lib/db";
import { BirthdayExperience } from "@/components/BirthdayExperience";

function resolveProject(slug: string) {
  if (slug === DEMO_BIRTHDAY_PROJECT.slug || slug === "demo") {
    return DEMO_BIRTHDAY_PROJECT;
  }
  return getProjectBySlug(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = resolveProject(slug);
  if (!project) {
    return { title: "Birthday Not Found | BdayCraft" };
  }
  return {
    title: `Happy ${project.age}th Birthday, ${project.recipientName}! | BdayCraft`,
    description: `A personalized birthday surprise crafted for ${project.recipientName}.`,
  };
}

async function PublicBirthdayContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = resolveProject(slug);
  if (!project) {
    notFound();
  }

  return (
    <BirthdayExperience
      data={{
        recipientName: project.recipientName,
        age: project.age,
        nicknames: project.nicknames,
        message: project.message,
        cakeStyle: project.cakeStyle,
        backgroundTheme: project.backgroundTheme,
        photoAnimation: project.photoAnimation,
        photos: project.photos,
      }}
    />
  );
}

export default function PublicBirthdayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFBF7] text-center">
          <p className="font-serif text-xl text-rose-700">
            Unwrapping birthday surprise...
          </p>
          <Link href="/" className="mt-3 text-xs text-slate-400 underline">
            BdayCraft
          </Link>
        </div>
      }
    >
      <PublicBirthdayContent params={params} />
    </Suspense>
  );
}
