"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminImageController from "@/components/owner/AdminImageController";

export default function ClientAppShell({ children }) {
  return (
    <>
      <Navbar />
      <main className="w-full flex-1">{children}</main>
      <Footer />
      <AdminImageController />
    </>
  );
}
