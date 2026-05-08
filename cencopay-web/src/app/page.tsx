"use client";
import { motion } from "framer-motion";

// Layout
import { DesktopNav } from "@/components/layout/DesktopNav";
import { BottomNav } from "@/components/layout/BottomNav";
import { DesktopFooter } from "@/components/layout/DesktopFooter";

// Sections — Mobile App UI
import { MobileTopBar } from "@/components/sections/MobileTopBar";
import { AppHeader } from "@/components/sections/AppHeader";
import { BalanceCarousel } from "@/components/sections/BalanceCarousel";
import { PromosBeneficios } from "@/components/sections/PromosBeneficios";
import { Coberturas } from "@/components/sections/Coberturas";
import { Servicios } from "@/components/sections/Servicios";

// Sections — Desktop Landing
import { HeroDesktop } from "@/components/sections/HeroDesktop";
import { DesktopFeatures } from "@/components/sections/DesktopFeatures";
import { DesktopPromos } from "@/components/sections/DesktopPromos";
import { DesktopDownload } from "@/components/sections/DesktopDownload";

export default function Home() {
  return (
    <>
      {/* ─── DESKTOP LAYOUT ──────────────────────────────── */}
      <DesktopNav />
      <HeroDesktop />
      <DesktopFeatures />
      <DesktopPromos />
      <DesktopDownload />
      <DesktopFooter />

      {/* ─── MOBILE APP UI ───────────────────────────────── */}
      {/* Shown only on mobile (md:hidden) */}
      <div className="md:hidden min-h-screen bg-[#F4F5F9] pb-24">
        {/* Blue top bar with logo */}
        <MobileTopBar />

        {/* Scrollable app body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative z-10 -mt-3"
        >
          {/* User greeting + notification */}
          <AppHeader />

          {/* Balance cards carousel */}
          <BalanceCarousel />

          {/* Promos */}
          <PromosBeneficios />

          {/* Coberturas */}
          <Coberturas />

          {/* Servicios */}
          <Servicios />

          {/* Bottom spacer for nav */}
          <div className="h-6" />
        </motion.div>
      </div>

      {/* Fixed bottom nav — mobile only */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </>
  );
}
