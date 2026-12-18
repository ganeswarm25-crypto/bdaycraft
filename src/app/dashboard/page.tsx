import React from "react";
import { Navbar } from "@/components/Navbar";
import { DashboardClient } from "@/components/DashboardClient";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF7]">
      <Navbar />
      <main className="flex-1">
        <DashboardClient />
      </main>
    </div>
  );
}
