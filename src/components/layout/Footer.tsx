export function Footer() {
  return (
    <footer className="w-full border-t border-[#1e40af] bg-[#1e3a8a] text-blue-100">
      <div className="w-full px-4 py-12 sm:px-6 md:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white">
              Oshine
            </p>
            <p className="mt-4 text-sm leading-relaxed">
              A beautiful and flexible portfolio theme for WordPress that comes
              with 52 unique and stunning demos, suitable for all creatives and
              businesses.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#demos" className="transition-colors hover:text-white">
                  Demos
                </a>
              </li>
              <li>
                <a href="#tatsu" className="transition-colors hover:text-white">
                  Page Builder
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="transition-colors hover:text-white"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-white"
                >
                  Reviews
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Brand Exponents
            </h4>
            <p className="text-sm leading-relaxed">
              Crafted with extensive care and precision. Loved by 35,000+
              customers worldwide.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-blue-400/30 pt-8 text-center text-sm">
          © {new Date().getFullYear()} Oshine Theme Replica. Built with Next.js,
          React, Tailwind CSS & Framer Motion.
        </div>
      </div>
    </footer>
  );
}
