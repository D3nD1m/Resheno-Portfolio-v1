import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "../public/fonts/Manrope-Variable.ttf",
  variable: "--font-manrope",
  display: "swap",
  weight: "400 800",
});

export const metadata: Metadata = {
  title: "РЕШЕНО — сайты, боты и ИИ для бизнеса и сообществ",
  description:
    "Digital-студия РЕШЕНО: лендинги, Telegram- и Discord-боты, ИИ-ассистенты и автоматизация для локального бизнеса, онлайн-сообществ и стримеров.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "РЕШЕНО — сайты, боты и ИИ для бизнеса и сообществ",
    description:
      "Понятные цифровые решения: от первого экрана до ИИ-соведущей на стриме.",
    locale: "ru_RU",
    type: "website",
    siteName: "РЕШЕНО",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans text-navy">{children}</body>
    </html>
  );
}
