"use client";
import { motion } from "framer-motion";
import { Shield, ChevronRight, Heart, Car, Home } from "lucide-react";
import { fadeUp, stagger } from "@/lib/utils";

const coberturas = [
  { icon: Shield, label: "Seguros y Asistencias", desc: "Protección integral para vos" },
  { icon: Heart, label: "Salud y Bienestar", desc: "Cobertura médica premium" },
  { icon: Car, label: "Auto y Movilidad", desc: "Asistencia en ruta 24hs" },
  { icon: Home, label: "Hogar", desc: "Tu casa siempre protegida" },
];

export function Coberturas() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="px-4 mt-6"
    >
      <motion.h2 variants={fadeUp} className="text-base font-bold text-gray-900 mb-3">
        Coberturas
      </motion.h2>

      <div className="flex flex-col gap-2">
        {coberturas.map((c, i) => (
          <motion.button
            key={c.label}
            custom={i}
            variants={fadeUp}
            whileHover={{ x: 4, backgroundColor: "#F8FAFF" }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 bg-white rounded-2xl px-4 py-3.5 shadow-sm w-full text-left transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-[#EBF0FF] flex items-center justify-center flex-shrink-0">
              <c.icon size={18} className="text-[#0052FF]" strokeWidth={1.8} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 leading-tight">{c.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{c.desc}</p>
            </div>
            <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
