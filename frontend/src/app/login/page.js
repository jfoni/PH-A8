"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-client";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedRedirect = searchParams.get("redirect");

  const redirectTo =
    requestedRedirect &&
    requestedRedirect.startsWith("/") &&
    !requestedRedirect.startsWith("//")
      ? requestedRedirect
      : "/";

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (status) setStatus("");

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("");

    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password;

    if (!email || !password) {
      setStatus("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await signIn.email({
        email,
        password,
        callbackURL: redirectTo,
      });

      if (error) {
        setStatus(
          error.message || "Invalid email or password. Please register first."
        );
        return;
      }

      if (!data) {
        setStatus("Login failed. Please check your credentials.");
        return;
      }

      router.replace(redirectTo);
      router.refresh();
    } catch (error) {
      console.error("Login error:", error);
      setStatus(
        error?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setStatus("");
    setLoading(true);

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: redirectTo,
      });

      if (error) {
        setStatus(
          error.message || "Google sign-in failed."
        );
        setLoading(false);
      }
    } catch (error) {
      console.error("Google login error:", error);
      setStatus(
        error?.message || "Google sign-in is currently unavailable."
      );
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center">
      <div className="max-w-5xl w-full min-h-[480px] grid grid-cols-1 lg:grid-cols-12 bg-[#F4F1EC] border border-[#484A36]/20 rounded-3xl overflow-hidden">
        <div className="lg:col-span-5 bg-[#484A36] text-[#FAF8F5] p-8 sm:p-12 flex flex-col justify-between items-start">
          <div className="space-y-4 text-left">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FAF8F5]/80">
              SunCart
            </p>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
              Welcome back.
            </h2>

            <p className="text-base sm:text-lg text-[#FAF8F5]/80 leading-relaxed max-w-xs">
              Sign in to continue to your store.
            </p>
          </div>

          <Link
            href="/"
            className="text-base font-medium text-[#FAF8F5]/90 hover:text-[#FAF8F5] transition-colors pt-8"
          >
            Back
          </Link>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-start items-stretch text-left">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25] mb-7">
            Sign In
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold uppercase tracking-wider text-[#484A36] mb-2"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={credentials.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold uppercase tracking-wider text-[#484A36]"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            {status && (
              <p
                role="alert"
                className="rounded-2xl px-4 py-3 text-base font-medium bg-[#FAF8F5] text-[#2D2E25] border border-red-400"
              >
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#484A36] text-[#FAF8F5] text-base sm:text-lg font-medium py-4 rounded-2xl hover:bg-[#383a2a] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/25 text-base font-medium py-3.5 rounded-2xl hover:border-[#484A36] transition-colors cursor-pointer disabled:opacity-60"
            >
              Continue with Google
            </button>
          </div>

          <div className="mt-7 pt-5 border-t border-[#484A36]/15 flex items-center justify-between text-base text-[#54626F]">
            <span>New here?</span>

            <Link
              href="/register"
              className="font-semibold text-[#2D2E25] hover:text-[#484A36] transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] text-[#484A36]">
          Loading...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}