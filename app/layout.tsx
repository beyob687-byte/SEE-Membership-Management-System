import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { AuthProvider } from "@/components/AuthProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// Raleway — the typeface used on socialenterpriseethiopia.org.
// Self-hosted (latin subset, variable weight) so builds work offline.
const sansFont = localFont({
  src: "./fonts/raleway-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEE Membership Portal | Social Enterprise Ethiopia",
  description:
    "The official membership portal of Social Enterprise Ethiopia: register, pay annual fees, verify membership, and access your certificate online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} ${sansFont.className}`}>
      <body className="min-h-screen flex flex-col bg-white text-foreground antialiased selection:bg-[#163149]/20 selection:text-[#163149]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <AuthProvider>
          <Suspense fallback={<div className="h-16 sm:h-20" aria-hidden="true" />}>
            <Header />
          </Suspense>
          <div id="main-content" className="flex-1">
            {children}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
