"use client";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "positive" | "new" | "info" | "warning";
  className?: string;
}

export function Badge({ children, variant = "info", className }: BadgeProps) {
  const variants = {
    positive: "bg-[#E6FFF5] text-[#00D084]",
    new: "bg-[#0052FF] text-white",
    info: "bg-[#EBF0FF] text-[#0052FF]",
    warning: "bg-[#FFF8E1] text-[#FFB800]",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", variants[variant], className)}>
      {children}
    </span>
  );
}
