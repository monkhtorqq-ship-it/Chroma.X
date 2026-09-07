import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHROMA.X",
  description: "Minimalist portfolio studio",
  icons: {
    icon: "data:,", // Энэ нь браузерийн default favicon-ийг хоосон тунгалаг болгож идэвхгүй болгоно
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-black">
        {children}
      </body>
    </html>
  );
}