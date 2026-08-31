import type { Metadata } from "next";
import { Space_Grotesk, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { PlayerBar } from "@/components/PlayerBar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Tyler Quach",
  description: "Tyler Quach's portfolio, presented as a music profile.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${sourceSerif.variable}`}>
      <body className="flex h-screen overflow-hidden bg-bg font-sans text-text-primary">
        <Sidebar />
        <div className="flex min-h-0 flex-1 flex-col">
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
          <PlayerBar />
        </div>
      </body>
    </html>
  );
}
