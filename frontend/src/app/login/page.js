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
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status.text) {
      setStatus({ type: "", text: "" });
    }
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedEmail = credentials.email.trim().toLowerCase();

    try {
      const rawUsers = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const users = rawUsers ? JSON.parse(rawUsers) : [];

      if (!Array.isArray(users) || users.length === 0) {
        setStatus({
          type: "error",
          text: "No registered account found. Please create an account first.",
        });
        return;
      }

      const matchedUser = users.find(
        (user) => user.email.toLowerCase() === normalizedEmail
      );

      if (!matchedUser) {
        setStatus({
          type: "error",
          text: "No account is registered with this email address.",
        });
        return;
      }

      if (matchedUser.password !== credentials.password) {
        setStatus({
          type: "error",
          text: "Incorrect password. Please try again.",
        });
        return;
      }

      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ name: matchedUser.name, email: matchedUser.email })
      );

      setStatus({
        type: "success",
        text: `Welcome back, ${matchedUser.name}. Redirecting...`,
      });

      setTimeout(() => {
        router.push("/my-profile");
      }, 500);
    } catch {
      setStatus({
        type: "error",
        text: "Unable to verify account details right now.",
      });
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] py-14 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl overflow-hidden">
        <div className="lg:col-span-5 bg-[#484A36] text-[#FAF8F5] p-7 sm:p-9 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FAF8F5]/15 text-[#FAF8F5]">
              Member Access
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
              Sign in to your SunCart space.
            </h2>
            <p className="text-sm text-[#FAF8F5]/80 leading-relaxed">
              Use the email and password from your registered account to open
              your profile and manage your routine notes.
            </p>
          </div>

          <div className="pt-6 border-t border-[#FAF8F5]/15 space-y-2 text-xs text-[#FAF8F5]/80">
            <p className="font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Need an Account?
            </p>
            <p className="leading-relaxed">
              Accounts without registration cannot sign in. Register first to
              unlock member access.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#484A36]">
              Welcome Back
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#2D2E25] mt-1">
              Sign In
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={credentials.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#484A36]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-xs font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors cursor-pointer"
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
                placeholder="Enter your password"
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            {status.text && (
              <div
                className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium border flex flex-wrap items-center justify-between gap-2 ${
                  status.type === "error"
                    ? "bg-[#FAF8F5] text-[#2D2E25] border-[#484A36]/50"
                    : "bg-[#FAF8F5] text-[#484A36] border-[#484A36]/25"
                }`}
              >
                <span>{status.text}</span>
                {status.type === "error" && (
                  <Link
                    href="/register"
                    className="underline font-semibold text-[#484A36] hover:text-[#2D2E25]"
                  >
                    Register now
                  </Link>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#484A36] text-[#FAF8F5] text-sm font-medium py-3 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#484A36]/10 flex items-center justify-between text-xs sm:text-sm text-[#54626F]">
            <span>New to SunCart?</span>
            <Link
              href="/register"
              className="font-semibold text-[#2D2E25] hover:text-[#484A36] transition-colors"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}