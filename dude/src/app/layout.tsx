import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Web3Provider from "@/components/providers/Web3Provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Apex Circuit | Avalanche Racing",
  description: "High-speed multiplayer racing on Avalanche. Own cars, mint tracks, compete for rewards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <Web3Provider>{children}</Web3Provider>
      </body>
    </html>
  );
}
