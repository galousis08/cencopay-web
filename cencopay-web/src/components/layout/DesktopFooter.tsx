"use client";
import { CencoPayLogo } from "@/components/ui/Logo";

const cols = [
  { title: "Producto", links: ["Billetera digital", "Tarjeta Visa", "Rendimientos", "Transferencias"] },
  { title: "Servicios", links: ["Recarga celular", "Pagar servicios", "Recarga SUBE", "Ver todo"] },
  { title: "Coberturas", links: ["Seguros y Asistencias", "Salud y Bienestar", "Auto y Movilidad", "Hogar"] },
  { title: "Empresa", links: ["Sobre CencoPay", "Blog", "Prensa", "Carreras"] },
];

export function DesktopFooter() {
  return (
    <footer className="hidden md:block bg-[#0A1628] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-5 gap-10">
          <div className="col-span-1">
            <CencoPayLogo white />
            <p className="text-blue-300 text-sm mt-3 leading-relaxed">
              La billetera digital que hace rendir tu plata.
            </p>
            <p className="text-blue-400 text-xs mt-4">
              © 2025 CencoPay.<br />Todos los derechos reservados.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-4">{col.title}</p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-blue-200 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-blue-400">Supervisado por el Banco Central de la República Argentina (BCRA).</p>
          <div className="flex gap-5">
            {["Términos", "Privacidad", "Cookies"].map((l) => (
              <a key={l} href="#" className="text-xs text-blue-400 hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
