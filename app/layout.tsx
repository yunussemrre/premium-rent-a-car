import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer"; // Footer import edildi

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Navbar />

        {/* Sayfa içeriği burada (En az ekran boyu kadar yer kaplasın ki footer aşağı itilsin) */}
        <div className="min-h-[80vh]">
          {children}
        </div>

        <Chatbot />
        <Footer /> {/* Footer'ı buraya, children'ın altına koyduk */}
      </body>
    </html>
  );
}