import "./globals.css";
import type { Metadata } from "next";
import { Geist, Open_Sans, Roboto_Mono } from "next/font/google";
import Footer from "@/components/Footer";

// GreyOrange brand type: Geist headings, Open Sans body, Roboto Mono labels.
const display = Geist({ subsets: ["latin"], variable: "--font-display" });
const sans = Open_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Support Portal · GreyOrange",
  description: "Every GreyOrange support tool in one place.",
};

// Runs before paint so the saved theme never flashes. Light (brand) is the default.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}<Footer /></body>
    </html>
  );
}
