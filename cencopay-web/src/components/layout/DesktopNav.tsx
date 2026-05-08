"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CencoPayLogo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const links = ["Inicio", "Productos", "Servicios", "Coberturas", "Nosotros"];

export function DesktopNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-8 h-16 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100" : "bg-transparent"
      }`}
    >
      <CencoPayLogo className={scrolled ? "" : "!text-white"} white={!scrolled} />

      <ul className="flex items-center gap-7">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className={`text-sm font-medium transition-colors hover:text-[#0052FF] ${
                scrolled ? "text-gray-600" : "text-white/80"
              }`}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        <Button variant={scrolled ? "ghost" : "ghost"} size="sm" className={!scrolled ? "text-white hover:bg-white/10" : ""}>
          Iniciar sesión
        </Button>
        <Button size="sm" className="bg-[#00D084] hover:bg-[#00b870] text-white shadow-[0_2px_12px_rgba(0,208,132,0.35)]">
          Descargar app
        </Button>
      </div>
    </motion.nav>
  );
}
