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
  metadataBase: new URL("https://resheno-portfolio-v1.vercel.app"),
  alternates: { canonical: "/" },
  title: "РЕШЕНО - сайты, боты и ИИ-ассистенты",
  description:
    "Разработка сайтов, Telegram- и Discord-ботов, ИИ-ассистентов и автоматизации под ключ. Денис делает всё сам: лендинги, боты с записью, CRM. Цены от 3 000 ₽, гарантия 2 недели.",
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
