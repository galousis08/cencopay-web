"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Home, CreditCard, QrCode, Grid3X3, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "productos", label: "Productos", icon: CreditCard },
  { id: "pagar", label: "Pagar", icon: QrCode, center: true },
  { id: "servicios", label: "Servicios", icon: Grid3X3 },
  { id: "ajustes", label: "Ajustes", icon: Settings },
];

export function BottomNav() {
  const [active, setActive] = useState("inicio");

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-end justify-around px-2 h-16">
        {navItems.map(({ id, label, icon: Icon, center }) => {
          const isActive = active === id;

          if (center) {
            return (
              <button
                key={id}
                onClick={() => setActive(id)}
                className="relative flex flex-col items-center -mt-6"
              >
                <motion.div
                  whileTap={{ scale: 0.92 }}
                  className="w-14 h-14 rounded-full bg-[#0052FF] flex items-center justify-center shadow-[0_4px_20px_rgba(0,82,255,0.45)] border-4 border-white"
                >
                  <Icon size={24} color="#ffffff" strokeWidth={2.2} />
                </motion.div>
                <span className="text-[10px] mt-1 font-medium text-gray-500">{label}</span>
              </button>
            );
          }

          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              className="flex flex-col items-center gap-0.5 pb-1 pt-2 flex-1 min-w-0 relative"
            >
              <motion.div whileTap={{ scale: 0.85 }} transition={{ duration: 0.12 }}>
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  color={isActive ? "#0052FF" : "#9CA3AF"}
                />
              </motion.div>
              <span className={cn("text-[10px] font-medium truncate", isActive ? "text-[#0052FF]" : "text-gray-400")}>
                {label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-dot"
                  className="absolute bottom-0 w-1 h-1 rounded-full bg-[#0052FF]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
