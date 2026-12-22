"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ElegantLoader from "@/components/ElegantLoader";
import AdminImageController from "@/components/owner/AdminImageController";

export default function ClientAppShell({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div suppressHydrationWarning className="glass-ocean-band min-h-screen">
        <div
          suppressHydrationWarning
          className="flex min-h-screen items-center justify-center"
        >
          <ElegantLoader subtitle="New Kaanch Ghar • Hardi Road, Burhar • Since 1990" />
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdminImageController />
    </>
  );
}
