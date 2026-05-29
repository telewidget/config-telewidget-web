"use client";

import { ConfiguratorMain } from "@/components/configurator/ConfiguratorMain";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
  return (
    <main className="min-h-screen">
      <ConfiguratorMain />
      <Toaster />
    </main>
  );
}

