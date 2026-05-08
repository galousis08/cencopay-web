import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CencoPay — Tu billetera digital",
  description: "Pagá, transferí y hacé rendir tu dinero con hasta +124% TNA. Todo en un solo lugar.",
  themeColor: "#0052FF",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
