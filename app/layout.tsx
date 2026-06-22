import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Week 1 Internship Project",
  description: "A Next.js app built for the Week 1 internship assignment.",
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
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Week 1 Project
        </footer>
      </body>
    </html>
  );
}
