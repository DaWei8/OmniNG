import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: '--font-urbanist'
});

export const metadata: Metadata = {
  title: "OmniNG | Discover What's Happening Around You",
  description: "OmniNG is your go-to platform for discovering events, activities, and experiences happening around you. From concerts and festivals to local meetups and workshops, OmniNG helps you find what's happening and connect with your community.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${urbanist.variable}`}>
      <body
        className={`antialiased min-h-screen relative bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white font-sans`}
      >
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
