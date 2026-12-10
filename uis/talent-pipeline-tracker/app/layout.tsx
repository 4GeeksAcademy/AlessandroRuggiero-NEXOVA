
import type { Metadata } from "next";
import Toast from "@/components/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talent Acquisition | Nexova",
  description: "Plataforma de gestión de talento de Nexova.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#f5f8fa] text-[#102b35] antialiased">
        {children}
        <Toast />
      </body>
    </html>
  );
}
