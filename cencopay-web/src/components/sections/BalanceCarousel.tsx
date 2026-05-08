"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Eye, EyeOff, TrendingUp, ChevronRight, ArrowUpDown, BarChart2, PauseCircle, Activity, Receipt } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const cards = [
  {
    id: 0,
    label: "Tu dinero disponible",
    badge: "+124%",
    amount: "$350.000,00",
    sub: "Cuenta digital",
    bg: "from-white to-[#F0F4FF]",
    actions: [
      { icon: ArrowUpDown, label: "Transferir" },
      { icon: BarChart2, label: "Rendimientos", isNew: true },
      { icon: PauseCircle, label: "Pausar tarjeta" },
      { icon: Activity, label: "Actividad" },
    ],
  },
  {
    id: 1,
    label: "Disponible en cuenta",
    badge: "+8%",
    amount: "$75.000,00",
    sub: "Caja de ahorro",
    bg: "from-white to-[#F0FFF8]",
    actions: [
      { icon: ArrowUpDown, label: "Transferir" },
      { icon: BarChart2, label: "Movimientos" },
      { icon: Receipt, label: "Pagar" },
      { icon: Activity, label: "Actividad" },
    ],
  },
  {
    id: 2,
    label: "Tarjeta de crédito",
    badge: "-3%",
    amount: "$128.500,00",
    sub: "Límite disponible",
    bg: "from-white to-[#FFF5F0]",
    actions: [
      { icon: Receipt, label: "Pagar resumen" },
      { icon: BarChart2, label: "Ver cuotas" },
      { icon: PauseCircle, label: "Bloquear" },
      { icon: Activity, label: "Actividad" },
    ],
  },
];

export function BalanceCarousel() {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const dragX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -50 && active < cards.length - 1) setActive((p) => p + 1);
    if (info.offset.x > 50 && active > 0) setActive((p) => p - 1);
  };

  return (
    <div className="px-4 mt-1 mb-2">
      <div className="overflow-hidden rounded-2xl" ref={containerRef}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn("bg-gradient-to-br rounded-2xl px-5 pt-5 pb-4 shadow-[0_4px_24px_rgba(0,82,255,0.08)] select-none cursor-grab active:cursor-grabbing", cards[active].bg)}
          >
            {/* Top row */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-gray-500">{cards[active].label}</span>
                <Badge variant="positive" className="text-[10px]">
                  <TrendingUp size={10} />
                  {cards[active].badge}
                </Badge>
              </div>
              <button
                onClick={() => setHidden((h) => !h)}
                className="flex items-center gap-1 text-xs text-[#0052FF] font-medium"
              >
                {cards[active].sub}
                <ChevronRight size={12} />
              </button>
            </div>

            {/* Balance */}
            <div className="flex items-center gap-3 mb-5">
              <motion.span
                key={hidden ? "hidden" : "visible"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[2rem] font-extrabold tracking-tight text-[#0052FF] leading-none"
              >
                {hidden ? "••••••••" : cards[active].amount}
              </motion.span>
              <button onClick={() => setHidden((h) => !h)} className="text-gray-400 mt-1">
                {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Action icons */}
            <div className="grid grid-cols-4 gap-2">
              {cards[active].actions.map(({ icon: Icon, label, isNew }: { icon: React.ElementType; label: string; isNew?: boolean }) => (
                <motion.button
                  key={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  className="flex flex-col items-center gap-2 relative"
                >
                  <div className="w-12 h-12 rounded-full bg-[#EBF0FF] flex items-center justify-center shadow-sm">
                    <Icon size={20} className="text-[#0052FF]" strokeWidth={1.8} />
                  </div>
                  {isNew && (
                    <span className="absolute -top-1 left-1/2 -translate-x-[40%] bg-[#0052FF] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      Nuevo
                    </span>
                  )}
                  <span className="text-[11px] font-medium text-gray-600 text-center leading-tight">{label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {cards.map((c) => (
          <button key={c.id} onClick={() => setActive(c.id)}>
            <motion.div
              animate={{ width: active === c.id ? 20 : 6, backgroundColor: active === c.id ? "#0052FF" : "#D1D5DB" }}
              transition={{ duration: 0.25 }}
              className="h-1.5 rounded-full"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
