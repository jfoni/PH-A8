"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  const isAuthenticated = Boolean(session?.user);

  useEffect(() => {
    if (!isPending && !isAuthenticated) {
      const redirectUrl = pathname
        ? `/login?redirect=${encodeURIComponent(pathname)}`
        : "/login";
      router.replace(redirectUrl);
    }
  }, [isPending, isAuthenticated, pathname, router]);

  if (isPending) {
    return (
      <section className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] px-4 sm:px-6 lg:px-8 py-14 flex items-center justify-center">
        <div className="max-w-md w-full bg-[#F4F1EC] border border-[#484A36]/20 rounded-3xl p-8 text-center space-y-3">
          <span className="loading loading-spinner loading-md text-[#484A36]"></span>
          <p className="text-base font-medium text-[#54626F]">
            Checking session...
          </p>
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}