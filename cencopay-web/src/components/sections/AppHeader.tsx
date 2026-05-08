"use client";
import { motion } from "framer-motion";
import { Bell, ChevronRight } from "lucide-react";
import { fadeIn } from "@/lib/utils";

export function AppHeader() {
  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="flex items-center justify-between px-5 pt-6 pb-4"
    >
      {/* Avatar + greeting */}
      <div className="flex items-center gap-3">
        <motion.div
          whileTap={{ scale: 0.93 }}
          className="w-11 h-11 rounded-full bg-[#0052FF] flex items-center justify-center text-white font-bold text-base shadow-[0_2px_8px_rgba(0,82,255,0.3)] cursor-pointer select-none"
        >
          NM
        </motion.div>
        <div>
          <p className="text-xs text-gray-400 font-medium">Bienvenida,</p>
          <div className="flex items-center gap-1">
            <p className="text-sm font-bold text-gray-900">Natalia Metrovich</p>
            <ChevronRight size={14} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Notification bell */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-100"
      >
        <Bell size={20} className="text-gray-600" />
        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#0052FF] border-2 border-white" />
      </motion.button>
    </motion.header>
  );
}
