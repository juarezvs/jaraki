import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaraki | Tecnologia que conecta. Soluções que transformam.",
  description:
    "A Jaraki desenvolve soluções inteligentes para governo, educação, saúde, finanças e sistemas sob medida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
