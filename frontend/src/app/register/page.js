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
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status.text) {
      setStatus({ type: "", text: "" });
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const normalizedEmail = formData.email.trim().toLowerCase();

    if (formData.password !== formData.confirmPassword) {
      setStatus({
        type: "error",
        text: "Password and Confirm Password do not match.",
      });
      return;
    }

    try {
      const rawUsers = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const users = rawUsers ? JSON.parse(rawUsers) : [];

      const alreadyExists = users.some(
        (user) => user.email.toLowerCase() === normalizedEmail
      );

      if (alreadyExists) {
        setStatus({
          type: "error",
          text: "An account with this email already exists. Please sign in.",
        });
        return;
      }

      const newUser = {
        name: trimmedName,
        email: normalizedEmail,
        password: formData.password,
        createdAt: new Date().toISOString(),
      };

      const updatedUsers = [...users, newUser];
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(updatedUsers));
      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ name: newUser.name, email: newUser.email })
      );

      setStatus({
        type: "success",
        text: "Account created successfully. Redirecting to your profile...",
      });

      setTimeout(() => {
        router.push("/my-profile");
      }, 600);
    } catch {
      setStatus({
        type: "error",
        text: "Could not save your account in browser storage.",
      });
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F5] text-[#2D2E25] py-14 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl overflow-hidden">
        <div className="lg:col-span-5 bg-[#484A36] text-[#FAF8F5] p-7 sm:p-9 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FAF8F5]/15 text-[#FAF8F5]">
              Member Registration
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
              Start your calm, sun-ready routine.
            </h2>
            <p className="text-sm text-[#FAF8F5]/80 leading-relaxed">
              Create your SunCart account to keep track of daily essentials,
              profile preferences, and seasonal favorites in one place.
            </p>
          </div>

          <div className="pt-6 border-t border-[#FAF8F5]/15 space-y-2 text-xs text-[#FAF8F5]/80">
            <p className="font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Account Check
            </p>
            <p className="leading-relaxed">
              Registered details are verified on sign-in so only existing
              accounts can access the member profile.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#484A36]">
              Create Account
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#2D2E25] mt-1">
              Join SunCart
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-1.5"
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
                placeholder="Enter your full name"
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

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
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                  className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="confirmPassword"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#484A36]"
                  >
                    Confirm Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="text-xs font-medium text-[#484A36] hover:text-[#2D2E25] transition-colors cursor-pointer"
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
                  className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] placeholder:text-[#54626F]/70 focus:outline-none focus:border-[#484A36]"
                />
              </div>
            </div>

            {status.text && (
              <div
                className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium border ${
                  status.type === "error"
                    ? "bg-[#FAF8F5] text-[#2D2E25] border-[#484A36]/50"
                    : "bg-[#FAF8F5] text-[#484A36] border-[#484A36]/25"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#484A36] text-[#FAF8F5] text-sm font-medium py-3 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#484A36]/10 flex items-center justify-between text-xs sm:text-sm text-[#54626F]">
            <span>Already registered?</span>
            <Link
              href="/login"
              className="font-semibold text-[#2D2E25] hover:text-[#484A36] transition-colors"
            >
              Sign in to account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}