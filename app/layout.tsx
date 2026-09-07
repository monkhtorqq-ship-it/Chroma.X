import { Syne, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

// Druk Wide-тай ойролцоо өргөн, тод гарчиг
const drukWide = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-druk",
  weight: ["700"],
});

// Alte Haas Grotesk-тэй ойролцоо цэвэрхэн эх бичвэр
const alteHaas = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

// DIN Alternate-тай ойролцоо цэсний фонт
const dinAlternate = Syne({
  subsets: ["latin"],
  variable: "--font-din",
  weight: ["500", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`
        ${drukWide.variable} 
        ${alteHaas.variable} 
        ${dinAlternate.variable}
      `}
    >
      <body className="font-sans antialiased bg-white text-black">
        {children}
      </body>
    </html>
  );
}