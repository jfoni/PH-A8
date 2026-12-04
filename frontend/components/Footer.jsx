import Link from "next/link";
import { Sun } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold text-white mb-3">
            <span className="p-1.5 rounded-lg bg-amber-400 text-slate-900">
              <Sun className="w-5 h-5" />
            </span>
            <span>SunCart</span>
          </div>
          <p className="text-sm text-slate-400 max-w-xs">
            Curated summer essentials, UV protection, and coastal gear designed for warm-weather adventures.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">Contact & Legal</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Email: support@suncart.store</li>
            <li>Phone: +1 (555) 234-5678</li>
            <li>Location: 102 Ocean Drive, Miami, FL</li>
            <li>
              <Link href="/#privacy" className="hover:text-amber-400 transition-colors">
                Privacy Policy & Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-sm">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-amber-400">
              Instagram
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-amber-400">
              Twitter / X
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-amber-400">
              Facebook
            </a>
          </div>
          <p className="text-xs text-slate-500 mt-6">
            © {new Date().getFullYear()} SunCart Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}