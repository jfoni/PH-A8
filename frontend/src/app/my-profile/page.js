"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, updateUser } from "@/lib/auth-client";

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [formData, setFormData] = useState({
    name: "",
    image: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login?redirect=/my-profile/update");
    } else if (session?.user) {
      setFormData({
        name: session.user.name || "",
        image: session.user.image || "",
      });
    }
  }, [isPending, session, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStatusMessage("");
    setErrorMessage("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setErrorMessage("");
    setSaving(true);

    const { error } = await updateUser({
      name: formData.name.trim(),
      image: formData.image.trim(),
    });

    setSaving(false);

    if (error) {
      setErrorMessage(error.message || "Could not update information.");
      return;
    }

    setStatusMessage("Information updated.");
    router.refresh();
    setTimeout(() => router.push("/my-profile"), 600);
  };

  if (isPending || !session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] text-[#484A36]">
        Loading...
      </div>
    );
  }

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-[#2D2E25] min-h-screen">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#484A36] bg-[#F4F1EC] px-3 py-1 rounded-full border border-[#484A36]/15 mb-3">
              Account Settings
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2D2E25]">
              Update Information
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#54626F]">
              Update your profile name and photo URL.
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
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Name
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
              htmlFor="image"
              className="block text-xs font-semibold uppercase tracking-wider text-[#484A36] mb-2"
            >
              Image URL
            </label>
            <input
              id="image"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/avatar.jpg"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#484A36]/20 px-4 py-2.5 text-sm text-[#2D2E25] focus:outline-none focus:border-[#484A36]"
            />
          </div>

          {statusMessage && (
            <p className="text-sm font-medium text-[#484A36] bg-[#FAF8F5] border border-[#484A36]/20 rounded-xl px-4 py-2.5">
              {statusMessage}
            </p>
          )}

          {errorMessage && (
            <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-300 rounded-xl px-4 py-2.5">
              {errorMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center bg-[#484A36] text-[#FAF8F5] text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#383a2a] transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? "Updating..." : "Update Information"}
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