import React from "react";
import { Navbar } from "@/components/Navbar";
import { BuilderWizard } from "@/components/BuilderWizard";

export default function CreatePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF7]">
      <Navbar />
      <main className="flex-1">
        <BuilderWizard mode="create" />
      </main>
    </div>
  );
}
