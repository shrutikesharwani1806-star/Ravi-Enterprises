"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/context/StoreContext";

const AdminImageController = dynamic(
  () => import("@/components/owner/AdminImageController"),
  { ssr: false }
);

export default function ClientAppShell({ children }) {
  const { isAdmin } = useStore();

  return (
    <>
      <Navbar />
      <main className="w-full flex-1">{children}</main>
      <Footer />
      {isAdmin && <AdminImageController />}
    </>
  );
}
