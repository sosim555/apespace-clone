import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ApeSpace - DeFi Trading Analytics Platform",
  description: "An all-in-one DeFi trading platform leveraging the fastest, most accurate on-chain data available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-[#0f1114] min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
