"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ACCOUNTS_STORAGE_KEY = "suncart_registered_users";
const SESSION_STORAGE_KEY = "suncart_active_user";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status) setStatus("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const normalizedEmail = formData.email.trim().toLowerCase();

    if (formData.password !== formData.confirmPassword) {
      setStatus("Passwords do not match.");
      return;
    }

    try {
      const rawUsers = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const users = rawUsers ? JSON.parse(rawUsers) : [];
      const exists = users.some(
        (user) => user.email.toLowerCase() === normalizedEmail
      );

      if (exists) {
        setStatus("Account already exists. Please sign in.");
        return;
      }

      const newUser = {
        name: trimmedName,
        email: normalizedEmail,
        password: formData.password,
      };

      localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify([...users, newUser])
      );
      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ name: newUser.name, email: newUser.email })
      );
      router.push("/home");
    } catch {
      setStatus("Could not create account.");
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
              Create account.
            </h2>
            <p className="text-base sm:text-lg text-[#FAF8F5]/80 leading-relaxed max-w-xs">
              Start with your daily essentials.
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
            Join SunCart
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold uppercase tracking-wider text-[#484A36] mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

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
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 chars"
                  className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-semibold uppercase tracking-wider text-[#484A36]"
                  >
                    Confirm
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="text-sm font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  className="w-full rounded-2xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-3.5 text-base sm:text-lg text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
                />
              </div>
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
              Create Account
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-[#484A36]/15 flex items-center justify-between text-base text-[#54626F]">
            <span>Already registered?</span>
            <Link
              href="/login"
              className="font-semibold text-[#2D2E25] hover:text-[#484A36] transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}