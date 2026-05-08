"use client";

export function CencoPayLogo({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    <span className={`font-bold text-xl tracking-tight select-none ${className}`}>
      <span style={{ color: white ? "#ffffff" : "#0052FF" }}>cenco</span>
      <span style={{ color: "#00D084" }}>pay</span>
    </span>
  );
}
