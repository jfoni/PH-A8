"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStatusMessage("");
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage("Signed in. Redirecting to profile...");
    router.push("/my-profile");
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen flex items-center">
      <div className="max-w-md w-full mx-auto bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#484A36]/15 mb-3">
            Welcome Back
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-[#2D2E25]">
            Sign In to SunCart
          </h1>
          <p className="mt-1.5 text-sm text-[#54626F]">
            Access your saved picks, routine focus, and profile settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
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
            <div className="flex items-center justify-between mb-2">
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

          {statusMessage && (
            <p className="text-sm font-medium text-[#484A36] bg-[#FAF8F5] border border-[#484A36]/20 rounded-xl px-4 py-2.5">
              {statusMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#484A36] text-[#FAF8F5] text-sm font-medium py-3 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="pt-4 border-t border-[#484A36]/10 flex items-center justify-between text-xs sm:text-sm text-[#54626F]">
          <span>New to SunCart?</span>
          <Link
            href="/register"
            className="font-medium text-[#2D2E25] hover:text-[#484A36] transition-colors"
          >
            Create an account
          </Link>
        </div>
      </div>
    </section>
  );
}