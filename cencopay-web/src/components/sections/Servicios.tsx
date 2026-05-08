"use client";
import { motion } from "framer-motion";
import { Smartphone, Zap, Train, Grid3X3 } from "lucide-react";
import { fadeUp, stagger } from "@/lib/utils";

const servicios = [
  { icon: Smartphone, label: "Recarga\ncelular", color: "#0052FF", bg: "#EBF0FF" },
  { icon: Zap, label: "Pagar\nservicios", color: "#0052FF", bg: "#EBF0FF" },
  { icon: Train, label: "Recarga\nSUBE", color: "#0052FF", bg: "#EBF0FF" },
  { icon: Grid3X3, label: "Ver\ntodo", color: "#6B7280", bg: "#F3F4F6" },
];

export function Servicios() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="px-4 mt-6 mb-4"
    >
      <motion.h2 variants={fadeUp} className="text-base font-bold text-gray-900 mb-4">
        Servicios
      </motion.h2>

      <div className="grid grid-cols-4 gap-3">
        {servicios.map((s, i) => (
          <motion.button
            key={s.label}
            custom={i}
            variants={fadeUp}
            whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(0,82,255,0.12)" }}
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center gap-2"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
              style={{ backgroundColor: s.bg }}
            >
              <s.icon size={24} color={s.color} strokeWidth={1.8} />
            </div>
            <span className="text-[11px] font-medium text-gray-600 text-center leading-tight whitespace-pre-line">
              {s.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
