
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SunCart | Summer Essentials Store",
  description:
    "Explore and shop curated summer essentials, eyewear, skincare, and beachwear.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D2E25]`}
      >
        <Toaster position="top-right" />

        <Suspense fallback={<div className="h-16" />}>
          <Navbar />
        </Suspense>

        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
