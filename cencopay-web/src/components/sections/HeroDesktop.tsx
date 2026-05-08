"use client";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CencoPayLogo } from "@/components/ui/Logo";
import { fadeUp, scaleIn, stagger } from "@/lib/utils";

const features = [
  { icon: Zap, text: "Transferencias al instante" },
  { icon: TrendingUp, text: "Rendimientos automáticos" },
  { icon: Shield, text: "Tu dinero siempre protegido" },
];

export function HeroDesktop() {
  return (
    <section className="hidden md:block relative overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#0052FF] to-[#003ACC] text-white">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#00D084]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#0052FF]/20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left: copy */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <CencoPayLogo white className="text-3xl" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight"
          >
            Tu billetera digital{" "}
            <span className="text-[#00D084]">que trabaja</span>{" "}
            para vos
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-5 text-lg text-blue-100 max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            Pagá, transferí y hacé rendir tu dinero con hasta{" "}
            <span className="text-[#00D084] font-bold">+124% TNA</span>. Todo en un solo lugar.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Button size="lg" className="bg-[#00D084] hover:bg-[#00b870] text-white shadow-[0_4px_20px_rgba(0,208,132,0.4)]">
              Empezar ahora <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
              Ver más info
            </Button>
          </motion.div>

          <motion.ul variants={stagger} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            {features.map((f, i) => (
              <motion.li key={f.text} custom={i} variants={fadeUp} className="flex items-center gap-2 text-sm text-blue-100">
                <f.icon size={16} className="text-[#00D084] flex-shrink-0" />
                {f.text}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right: phone mockup */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex-shrink-0 w-64 lg:w-80"
        >
          <div className="relative">
            {/* Phone frame */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] border-4 border-white/20 bg-[#F4F5F9]">
              <img
                src="/home-design.jpg"
                alt="CencoPay App"
                className="w-full object-cover object-top"
                style={{ maxHeight: 580 }}
              />
            </div>
            {/* Floating stat badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 top-16 glass rounded-2xl px-4 py-3 shadow-xl"
            >
              <p className="text-[10px] text-gray-500 font-medium">Rendimiento</p>
              <p className="text-lg font-extrabold text-[#00D084]">+124%</p>
              <p className="text-[10px] text-gray-400">TNA anual</p>
            </motion.div>
            {/* Floating transfer badge */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-6 bottom-24 glass rounded-2xl px-4 py-3 shadow-xl"
            >
              <p className="text-[10px] text-gray-500 font-medium">Última transferencia</p>
              <p className="text-base font-extrabold text-gray-900">$15.000</p>
              <p className="text-[10px] text-[#00D084]">✓ Acreditado</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
