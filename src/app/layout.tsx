import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "AntesDepois.studio — Refazemos sites antes de falar contigo",
  description:
    "Refazemos sites maus, confusos ou desactualizados e mostramos um protótipo real antes de pedir decisão.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className={`${sourceSans.variable} ${fraunces.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
