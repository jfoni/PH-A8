"use client";

import { useState } from "react";
import Link from "next/link";

export default function UpdateProfilePage() {
  const [formData, setFormData] = useState({
    name: "SunCart Member",
    email: "member@suncart.store",
    routineFocus: "Daily SPF 50+ & Mist",
    bio: "Looking for lightweight daily sun protection, soothing mists, and warm-weather essentials.",
  });

  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSavedMessage("");
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedMessage("Profile preferences updated.");
  };

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full border border-[#484A36]/15 mb-3">
              Account Settings
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Update Profile
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#54626F]">
              Customize your SunCart profile details and daily summer care focus.
            </p>
          </div>

          <Link
            href="/my-profile"
            className="inline-flex items-center justify-center bg-[#F4F1EC] text-[#2D2E25] border border-[#484A36]/20 text-sm font-medium px-4 py-2.5 rounded-xl hover:border-[#484A36]/45 transition-colors w-fit"
          >
            Back to Profile
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#F4F1EC] border border-[#484A36]/15 rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
              />
            </div>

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
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="routineFocus"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Routine Focus
            </label>
            <select
              id="routineFocus"
              name="routineFocus"
              value={formData.routineFocus}
              onChange={handleChange}
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
            >
              <option value="Daily SPF 50+ & Mist">Daily SPF 50+ &amp; Mist</option>
              <option value="Post-Sun Hydration">Post-Sun Hydration</option>
              <option value="Outdoor UV Gear & Eyewear">Outdoor UV Gear &amp; Eyewear</option>
              <option value="Minimalist Barrier Care">Minimalist Barrier Care</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="bio"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Notes &amp; Preferences
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={4}
              value={formData.bio}
              onChange={handleChange}
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
            />
          </div>

          {savedMessage && (
            <p className="text-sm font-medium text-[#484A36] bg-[#FAF8F5] border border-[#484A36]/20 rounded-xl px-4 py-2.5">
              {savedMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer"
            >
              Save Changes
            </button>
            <Link
              href="/my-profile"
              className="inline-flex items-center justify-center bg-[#FAF8F5] text-[#2D2E25] border border-[#484A36]/20 text-sm font-medium px-6 py-3 rounded-xl hover:border-[#484A36]/45 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}