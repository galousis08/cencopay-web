"use client";
import { motion } from "framer-motion";
import { CencoPayLogo } from "@/components/ui/Logo";

export function MobileTopBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="md:hidden bg-[#0052FF] px-5 pt-12 pb-6 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-[#F4F5F9] rounded-t-3xl" />

      <CencoPayLogo white className="text-2xl" />
      <p className="text-blue-100 text-sm mt-1">La billetera que hace rendir tu plata</p>
    </motion.div>
  );
}
