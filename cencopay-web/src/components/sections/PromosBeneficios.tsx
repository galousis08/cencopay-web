"use client";
import { motion } from "framer-motion";
import { TrendingUp, ChevronRight, Gift } from "lucide-react";
import { fadeUp, stagger } from "@/lib/utils";

const promos = [
  {
    icon: TrendingUp,
    iconBg: "#E6FFF5",
    iconColor: "#00D084",
    badge: "+124%",
    badgeBg: "#00D084",
    title: "Activá tu cuenta digital remunerada,",
    subtitle: "y hacé rendir tu disponible.",
    cta: "Ir a mis beneficios",
    ctaColor: "#0052FF",
    bg: "bg-white",
  },
  {
    icon: Gift,
    iconBg: "#EBF0FF",
    iconColor: "#0052FF",
    badge: "Nuevo",
    badgeBg: "#0052FF",
    title: "¡Descubrí los beneficios que tenemos para vos!",
    subtitle: "Exclusivo para clientes CencoPay.",
    cta: "Ir a mis beneficios",
    ctaColor: "#ffffff",
    bg: "bg-[#0052FF]",
    dark: true,
  },
];

export function PromosBeneficios() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="px-4 mt-6"
    >
      <motion.h2 variants={fadeUp} className="text-base font-bold text-gray-900 mb-3">
        Promociones y beneficios
      </motion.h2>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {promos.map((p, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(0,82,255,0.12)" }}
            whileTap={{ scale: 0.97 }}
            className={`flex-shrink-0 w-72 rounded-2xl p-4 cursor-pointer shadow-sm ${p.bg}`}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: p.iconBg }}
              >
                <p.icon size={20} color={p.iconColor} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full text-white mb-1"
                  style={{ backgroundColor: p.badgeBg }}
                >
                  {p.badge}
                </span>
                <p className={`text-sm font-semibold leading-snug ${p.dark ? "text-white" : "text-[#0052FF]"}`}>
                  {p.title}
                </p>
                <p className={`text-xs mt-0.5 ${p.dark ? "text-blue-100" : "text-gray-500"}`}>
                  {p.subtitle}
                </p>
              </div>
            </div>
            <button
              className={`mt-3 flex items-center gap-1 text-xs font-semibold`}
              style={{ color: p.ctaColor }}
            >
              {p.cta} <ChevronRight size={13} />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
