"use client";
import { motion } from "framer-motion";
import { TrendingUp, ChevronRight, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/lib/utils";

export function DesktopPromos() {
  return (
    <section className="hidden md:block bg-[#F4F5F9]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-6xl mx-auto px-6 py-20"
      >
        <motion.div variants={fadeUp} className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#0052FF] uppercase">Exclusivo para clientes</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">Promociones y beneficios</h2>
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-[#0052FF]">
            Ver todos <ChevronRight size={16} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Big promo card */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 bg-gradient-to-br from-[#0052FF] to-[#003ACC] rounded-2xl p-8 text-white relative overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00D084]/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#00D084]/20 flex items-center justify-center">
                  <TrendingUp size={24} className="text-[#00D084]" />
                </div>
                <span className="bg-[#00D084] text-white text-xs font-bold px-3 py-1 rounded-full">+124% TNA</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-2">Activá tu cuenta digital remunerada</h3>
              <p className="text-blue-100 text-sm mb-6 max-w-md">
                Tu saldo disponible genera intereses automáticamente. Sin mínimos, sin plazos fijos. Hacé rendir tu plata desde ya.
              </p>
              <Button className="bg-white text-[#0052FF] hover:bg-blue-50">
                Activar ahora <ChevronRight size={16} />
              </Button>
            </div>
          </motion.div>

          {/* Side cards */}
          <div className="flex flex-col gap-4">
            {[
              { icon: Gift, title: "Beneficios exclusivos", desc: "Descuentos en tus compras favoritas con tu tarjeta CencoPay.", color: "#8B5CF6", bg: "#F3EEFF" },
              { icon: Star, title: "Programa de puntos", desc: "Acumulá puntos con cada pago y canjeálos por premios.", color: "#FFB800", bg: "#FFF8E1" },
            ].map((c) => (
              <motion.div
                key={c.title}
                variants={fadeUp}
                whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
                className="bg-white rounded-2xl p-5 cursor-pointer flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: c.bg }}>
                  <c.icon size={18} color={c.color} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{c.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
