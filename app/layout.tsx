import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { AuthProvider } from "@/components/AuthProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const sansFont = localFont({
  src: "./fonts/geist-sans.woff2",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Social Enterprise Ethiopia - Membership Management System",
  description:
    "Digitizing and streamlining registration, membership management, annual fee payment, verification, and certification for social enterprises in Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sansFont.className}>
      <body className="min-h-screen flex flex-col bg-white text-black antialiased selection:bg-[#007a6e]/20 selection:text-[#007a6e]">
        <AuthProvider>
          <Suspense fallback={<div className="h-16 sm:h-20" aria-hidden="true" />}>
            <Header />
          </Suspense>
          <div className="flex-1">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
