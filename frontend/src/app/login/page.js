"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ACCOUNTS_STORAGE_KEY = "suncart_registered_users";
const SESSION_STORAGE_KEY = "suncart_active_user";

export default function LoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status) setStatus("");
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalizedEmail = credentials.email.trim().toLowerCase();

    try {
      const rawUsers = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const users = rawUsers ? JSON.parse(rawUsers) : [];
      const matchedUser = users.find(
        (user) => user.email.toLowerCase() === normalizedEmail
      );

      if (!matchedUser) {
        setStatus("No account found. Create an account first.");
        return;
      }

      if (matchedUser.password !== credentials.password) {
        setStatus("Incorrect password.");
        return;
      }

      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ name: matchedUser.name, email: matchedUser.email })
      );
      router.push("/home");
    } catch {
      setStatus("Could not sign in.");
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
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            {status && (
              <p className="rounded-2xl px-4 py-3 text-base font-medium bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/30">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#484A36] text-[#FAF8F5] text-base sm:text-lg font-medium py-4 rounded-2xl hover:bg-[#383a2a] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-[#484A36]/15 flex items-center justify-between text-base text-[#54626F]">
            <span>New here?</span>
            <Link
              href="/register"
              className="font-semibold text-[#2D2E25] hover:text-[#484A36] transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}