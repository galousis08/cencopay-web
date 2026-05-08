"use client";
import { motion } from "framer-motion";
import { TrendingUp, CreditCard, Smartphone, Train, Shield, Zap } from "lucide-react";
import { fadeUp, stagger } from "@/lib/utils";

const features = [
  {
    icon: TrendingUp,
    color: "#00D084",
    bg: "#E6FFF5",
    title: "Rendimientos automáticos",
    desc: "Tu saldo disponible genera intereses desde el primer peso, todos los días.",
    stat: "+124% TNA",
  },
  {
    icon: Zap,
    color: "#0052FF",
    bg: "#EBF0FF",
    title: "Transferencias al instante",
    desc: "Enviá y recibí plata 24/7, los 365 días del año. Sin costo.",
    stat: "24/7 gratis",
  },
  {
    icon: CreditCard,
    color: "#FF6B35",
    bg: "#FFF0EB",
    title: "Tarjeta Visa prepaga",
    desc: "Pagá en comercios físicos y online. Pausala con un toque.",
    stat: "Visa prepaga",
  },
  {
    icon: Smartphone,
    color: "#8B5CF6",
    bg: "#F3EEFF",
    title: "Recarga de celular",
    desc: "Recargá cualquier operadora desde la app en segundos.",
    stat: "Todos los operadores",
  },
  {
    icon: Train,
    color: "#0052FF",
    bg: "#EBF0FF",
    title: "Recarga SUBE",
    desc: "Cargá tu SUBE sin salir de casa. Disponible las 24hs.",
    stat: "Inmediata",
  },
  {
    icon: Shield,
    color: "#00D084",
    bg: "#E6FFF5",
    title: "Seguros y Coberturas",
    desc: "Protegé tu salud, auto y hogar. Cotizá en segundos.",
    stat: "Desde $0",
  },
];

export function DesktopFeatures() {
  return (
    <section className="hidden md:block bg-white">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-6xl mx-auto px-6 py-20"
      >
        <motion.div variants={fadeUp} className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#0052FF] uppercase">Lo que podés hacer</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mt-2">
            Todo lo que necesitás,<br />en un solo lugar
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            CencoPay es la billetera digital que simplifica tu vida financiera.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fadeUp}
              whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(0,82,255,0.10)" }}
              className="bg-white rounded-2xl p-6 border border-gray-100 cursor-pointer transition-shadow"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: f.bg }}
              >
                <f.icon size={22} color={f.color} strokeWidth={2} />
              </div>
              <p className="text-xs font-bold tracking-wide mb-1" style={{ color: f.color }}>
                {f.stat}
              </p>
              <h3 className="text-base font-bold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
