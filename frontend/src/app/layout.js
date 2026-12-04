import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SunCart | Summer Essentials Store",
  description: "Explore and shop curated summer essentials, eyewear, skincare, and beachwear.",
};

function SunCartLogo() {
  return (
    <span className="w-7 h-7 rounded-lg bg-[#484A36] text-[#FAF8F5] flex items-center justify-center shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    </span>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D2E25]`}>
        <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6DFD5]">
          <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="navbar-start">
              <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#484A36]">
                <SunCartLogo />
                <span>SunCart</span>
              </Link>
            </div>
            <div className="navbar-center hidden md:flex">
              <ul className="menu menu-horizontal gap-2 text-[#5C5E4B] font-medium">
                <li>
                  <Link href="/" className="hover:bg-[#F4F1EC] hover:text-[#484A36]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:bg-[#F4F1EC] hover:text-[#484A36]">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/my-profile" className="hover:bg-[#F4F1EC] hover:text-[#484A36]">
                    My Profile
                  </Link>
                </li>
              </ul>
            </div>
            <div className="navbar-end gap-2">
              <Link href="/login" className="btn btn-sm btn-ghost text-[#484A36] hover:bg-[#F4F1EC]">
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-sm bg-[#484A36] hover:bg-[#3A3C2B] text-[#FAF8F5] border-none"
              >
                Register
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-grow">{children}</main>

        <footer className="bg-[#3A3C2B] text-[#E6DFD5] py-10 px-4 mt-16">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div>
              <span className="font-bold text-[#FAF8F5] text-base">SunCart</span>
              <span className="text-[#C7C2B8] ml-2">• Summer Essentials Store</span>
            </div>
            <div className="text-[#C7C2B8]">
              support@suncart.store • Privacy Policy • Instagram • X • Facebook
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}