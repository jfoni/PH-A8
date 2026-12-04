"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Sun } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleLogout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "My Profile", href: "/my-profile" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-100">
      <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={pathname === link.href ? "font-semibold text-amber-600" : ""}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">
            <span className="p-1.5 rounded-lg bg-amber-400 text-slate-900">
              <Sun className="w-5 h-5" />
            </span>
            <span>SunCart</span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-lg font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-amber-50 text-amber-700 font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-3">
          {isPending ? (
            <span className="loading loading-spinner loading-sm text-amber-500"></span>
          ) : session?.user ? (
            <div className="flex items-center gap-3">
              <Link href="/my-profile" className="tooltip tooltip-bottom" data-tip={session.user.name || "Profile"}>
                <div className="avatar">
                  <div className="w-9 h-9 rounded-full ring ring-amber-400 ring-offset-base-100 ring-offset-1">
                    <img
                      src={session.user.image || "https://i.ibb.co/5GzXkwq/user.png"}
                      alt={session.user.name || "User Avatar"}
                    />
                  </div>
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="btn btn-sm bg-slate-900 hover:bg-slate-800 text-white border-none"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="btn btn-sm btn-ghost text-slate-700">
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-sm bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold border-none"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}