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
  title: "РЕШЕНО - сайты, боты и ИИ-ассистенты",
  description:
    "Денис: делаю сайты, Telegram- и Discord-ботов, ИИ-ассистентов и автоматизацию для бизнеса, сообществ и стримеров. Все примеры - реальные проекты.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "РЕШЕНО - сайты, боты и ИИ-ассистенты",
    description:
      "Сайты, боты и ИИ, которые решают задачи каждый день. Все примеры - реальные проекты.",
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
