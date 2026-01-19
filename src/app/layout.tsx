import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexvora - AI-Powered IT Solutions",
  description: "Cutting-edge technology implementation, consulting, and AI solutions for your business",
  keywords: "IT solutions, AI, technology consulting, software development",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-dark text-white`}>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
