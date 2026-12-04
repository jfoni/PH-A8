"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import PopularProducts from "@/components/PopularProducts";
import SummerTips from "@/components/SummerTips";
import TopBrands from "@/components/TopBrands";

const SESSION_STORAGE_KEY = "suncart_active_user";

export default function HomePage() {
  const [checked, setChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const rawSession = localStorage.getItem(SESSION_STORAGE_KEY);
      const activeUser = rawSession ? JSON.parse(rawSession) : null;
      setIsAuthenticated(Boolean(activeUser && activeUser.email));
    } catch {
      setIsAuthenticated(false);
    } finally {
      setChecked(true);
    }
  }, []);

  if (!checked) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] px-4 sm:px-6 lg:px-8 py-16 flex items-center">
        <div className="max-w-5xl mx-auto w-full bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-8 sm:p-12 lg:p-14">
          <p className="text-lg sm:text-xl text-[#54626F]">Loading SunCart...</p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] px-4 sm:px-6 lg:px-8 py-16 flex items-center">
        <div className="max-w-5xl mx-auto w-full bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-8 sm:p-12 lg:p-14 space-y-10">
          <div className="space-y-5 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#484A36]">
              SunCart
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-[#2D2E25]">
              Everyday sun care &amp; summer essentials.
            </h1>
            <p className="text-lg sm:text-xl text-[#54626F] leading-relaxed">
              Sign in or create an account to continue to your home store,
              popular products, and seasonal care picks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-base sm:text-lg font-medium px-8 py-4 rounded-2xl hover:bg-[#383a2a] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/25 text-base sm:text-lg font-medium px-8 py-4 rounded-2xl hover:border-[#484A36]/50 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25]">
      <Hero />
      <PopularProducts />
      <SummerTips />
      <TopBrands />
    </main>
  );
}