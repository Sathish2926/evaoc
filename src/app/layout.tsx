import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ACOProvider } from "@/hooks/useACOStore";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EV Charging Route Optimizer | ACO Algorithm",
  description: "Interactive web application for Electric Vehicle routing using Ant Colony Optimization algorithm. Visualize how swarm intelligence discovers optimal charging-aware routes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ACOProvider>
          {children}
        </ACOProvider>
      </body>
    </html>
  );
}
