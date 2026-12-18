import React, { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { BuilderWizard } from "@/components/BuilderWizard";
import { getCurrentUser } from "@/lib/auth";
import { getProjectById } from "@/lib/db";

async function EditContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/auth?next=/edit/${encodeURIComponent(id)}`);
  }

  const project = getProjectById(id);
  if (!project || project.userId !== user.id) {
    notFound();
  }

  return (
    <>
      <Navbar initialUser={user} />
      <main className="flex-1">
        <BuilderWizard
          mode="edit"
          initialProject={project}
          initialUser={user}
        />
      </main>
    </>
  );
}

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF7]">
      <Suspense
        fallback={
          <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-sm text-slate-500">
            <span>Loading editor...</span>
            <Link href="/dashboard" className="text-rose-600 underline">
              Back to Dashboard
            </Link>
          </div>
        }
      >
        <EditContent params={params} />
      </Suspense>
    </div>
  );
}
