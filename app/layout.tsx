import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import LibraryShell from "@/components/LibraryShell";
import Providers from "@/components/Providers";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UI Pattern Library — Reusable Design Assets",
  description:
    "Personal library of reusable atmospheric gradients, product showcases, and editorial case study card layouts.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <Providers>
          <LibraryShell>{children}</LibraryShell>
        </Providers>
      </body>
    </html>
  );
}
