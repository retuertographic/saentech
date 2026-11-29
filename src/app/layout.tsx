import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saentech Canarias",
  description: "Mayorista y distribuidor informático en Canarias",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Saentech Canarias",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#1e3a5f]">{children}</body>
    </html>
  );
}
