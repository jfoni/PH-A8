import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F4F1EC] text-[#2D2E25] border-t border-[#484A36]/15 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link
            href="/"
            className="inline-block text-xl font-bold tracking-tight text-[#2D2E25] mb-3"
          >
            SunCart
          </Link>
          <p className="text-sm text-[#54626F] max-w-xs leading-relaxed">
            Curated summer essentials, UV protection, and coastal gear designed for warm-weather adventures.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#484A36] mb-3">
            Contact &amp; Legal
          </h3>
          <ul className="space-y-2 text-sm text-[#54626F]">
            <li>Email: support@suncart.store</li>
            <li>Phone: +1 (555) 234-5678</li>
            <li>Location: 102 Ocean Drive, Miami, FL</li>
            <li>
              <Link
                href="/#privacy"
                className="hover:text-[#2D2E25] transition-colors"
              >
                Privacy Policy &amp; Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#484A36] mb-3">
            Follow Us
          </h3>
          <div className="flex flex-wrap gap-4 text-sm text-[#54626F]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2D2E25] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2D2E25] transition-colors"
            >
              Twitter / X
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2D2E25] transition-colors"
            >
              Facebook
            </a>
          </div>
          <p className="text-xs text-[#54626F] mt-6">
            &copy; {new Date().getFullYear()} SunCart Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}