"use client";
import { motion } from "framer-motion";
import { Smartphone, Apple } from "lucide-react";
import { CencoPayLogo } from "@/components/ui/Logo";
import { fadeUp, stagger } from "@/lib/utils";

export function DesktopDownload() {
  return (
    <section className="hidden md:block bg-gradient-to-br from-[#0A1628] via-[#001A66] to-[#0052FF] text-white overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D084]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12"
      >
        <div className="flex-1 text-center lg:text-left">
          <motion.div variants={fadeUp} className="mb-4">
            <CencoPayLogo white />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl lg:text-5xl font-extrabold leading-tight">
            Descargá la app<br />y empezá hoy
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-blue-100 mt-4 text-lg max-w-md mx-auto lg:mx-0">
            Disponible para iOS y Android. Gratis, sin comisiones de apertura.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 bg-white text-gray-900 rounded-2xl px-6 py-3.5 font-semibold shadow-lg"
            >
              <Apple size={22} />
              <div className="text-left">
                <p className="text-[10px] text-gray-500">Disponible en</p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 bg-white/10 border border-white/20 text-white rounded-2xl px-6 py-3.5 font-semibold"
            >
              <Smartphone size={22} />
              <div className="text-left">
                <p className="text-[10px] text-blue-200">Disponible en</p>
                <p className="text-sm font-bold">Google Play</p>
              </div>
            </motion.button>
          </motion.div>
        </div>

        {/* Phone images side by side */}
        <motion.div variants={fadeUp} custom={2} className="flex gap-4 items-end flex-shrink-0">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-44 rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)] border-2 border-white/20 mb-8"
          >
            <img src="/home-design.jpg" alt="App screen 1" className="w-full" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="w-44 rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)] border-2 border-white/20"
          >
            <img src="/mobile-design.png" alt="App screen 2" className="w-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
