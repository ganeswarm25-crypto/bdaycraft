import { NextResponse } from "next/server";
import { DEMO_BIRTHDAY_PROJECT } from "@/lib/catalog";
import { getProjectBySlug } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (slug === DEMO_BIRTHDAY_PROJECT.slug || slug === "demo") {
    return NextResponse.json({ project: DEMO_BIRTHDAY_PROJECT });
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    return NextResponse.json(
      { error: "Birthday website not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ project });
}
