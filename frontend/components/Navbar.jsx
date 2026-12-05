
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Sun, Menu, LogOut } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user;

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to log out");
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "My Profile", href: "/my-profile" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#484A36]/15 text-[#2D2E25]">
      <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-sm lg:hidden text-[#2D2E25] hover:bg-[#F4F1EC] rounded-xl"
            >
              <Menu className="w-5 h-5" />
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#FAF8F5] border border-[#484A36]/20 rounded-2xl z-20 mt-3 w-52 p-2 shadow-md space-y-1"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`rounded-xl py-2.5 px-3 font-medium transition-colors ${
                        isActive
                          ? "bg-[#DCE2D2] text-[#2D2E25] font-semibold"
                          : "text-[#54626F] hover:text-[#2D2E25] hover:bg-[#F4F1EC]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#2D2E25]"
          >
            <span className="p-2 rounded-xl bg-[#484A36] text-[#FAF8F5] flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </span>
            <span>SunCart</span>
          </Link>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="navbar-center hidden lg:flex"
        >
          <ul className="flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#DCE2D2] text-[#2D2E25] font-semibold"
                        : "text-[#54626F] hover:text-[#2D2E25] hover:bg-[#F4F1EC]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-end gap-2.5">
          {isPending ? (
            <span className="loading loading-spinner loading-sm text-[#484A36]"></span>
          ) : user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/my-profile"
                title={user.name || "My Profile"}
                className="flex items-center gap-2.5 rounded-full pr-2 py-1 hover:bg-[#F4F1EC] transition-colors"
              >
                <div className="avatar">
                  <div className="w-9 h-9 rounded-full ring-2 ring-[#484A36] ring-offset-2 ring-offset-[#FAF8F5] overflow-hidden bg-[#F4F1EC]">
                    <img
                      src={user.image || "https://i.ibb.co/5GzXkwq/user.png"}
                      alt={user.name || "User Avatar"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <span className="hidden sm:inline text-sm font-medium text-[#2D2E25] max-w-[110px] truncate">
                  {user.name || "Profile"}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 bg-[#484A36] hover:bg-[#383a2a] text-[#FAF8F5] text-sm font-medium px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex items-center justify-center text-[#2D2E25] hover:bg-[#F4F1EC] border border-[#484A36]/20 text-sm font-medium px-4 py-2 rounded-xl transition-colors"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center justify-center bg-[#484A36] hover:bg-[#383a2a] text-[#FAF8F5] text-sm font-medium px-4 py-2 rounded-xl transition-colors"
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
