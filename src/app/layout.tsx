import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, perfected",
  description: "Experience the next generation of industry-leading noise cancellation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-brand-dark text-white selection:bg-brand-primary/30 selection:text-white`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
