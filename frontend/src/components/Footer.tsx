
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#10291D] text-white">

      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#1F5C3A]/30 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#1F5C3A]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          <div className="lg:col-span-1">

            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/assets/logo.png"
                alt="ZeroWaste Logo"
                width={140}
                height={140}
                className="h-auto w-35 object-contain"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              Connecting surplus food with those who need it.
              Together, we can reduce food waste, support communities,
              and build a more sustainable future.
            </p>

            <div className="mt-6 flex items-center gap-3">

              <Link
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all hover:border-[#4ADE80]/40 hover:bg-[#1F5C3A] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M13.5 21v-7.1h2.4l.4-2.8h-2.8V9.3c0-.8.3-1.4 1.4-1.4h1.5V5.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v1.8H7.6v2.8h2.6V21h3.3Z" />
                </svg>
              </Link>

              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all hover:border-[#4ADE80]/40 hover:bg-[#1F5C3A] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="0.8" fill="currentColor" />
                </svg>
              </Link>

              <Link
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all hover:border-[#4ADE80]/40 hover:bg-[#1F5C3A] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M6.5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM5 10h3v9H5v-9Zm5 0h2.9v1.2h.1a3.2 3.2 0 0 1 2.9-1.5c3.1 0 3.6 2 3.6 4.5V19h-3v-4.2c0-1 0-2.3-1.5-2.3s-1.8 1.1-1.8 2.2V19h-3v-9Z" />
                </svg>
              </Link>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all hover:border-[#4ADE80]/40 hover:bg-[#1F5C3A] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path fillRule="evenodd" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .26.18.57.69.48A10 10 0 0 0 12 2Z" clipRule="evenodd" />
                </svg>
              </a>

            </div>
          </div>

          <div>
            <h3 className="mb-6 text-base font-semibold tracking-wide">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {[
                { name: 'Home', href: '/' },
                { name: 'Browse Food', href: '/browse' },
                { name: 'How It Works', href: '/how-it-works' },
                { name: 'About Us', href: '/about' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 transition-colors hover:translate-x-1 hover:text-[#86EFAC] inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-semibold tracking-wide">
              Get Involved
            </h3>

            <ul className="space-y-4">
              {[
                { name: 'Donate Food', href: '/register' },
                { name: 'Find Food', href: '/browse' },
                { name: 'Join Our Community', href: '/register' },
                { name: 'Create Account', href: '/register' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-white/60 transition-all hover:translate-x-1 hover:text-[#86EFAC]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-semibold tracking-wide">
              Make a Difference
            </h3>

            <p className="mb-6 text-sm leading-7 text-white/60">
              Every meal saved makes a difference.
              Join ZeroWaste and become a part of the solution.
            </p>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1F5C3A] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-1 hover:bg-[#267448] hover:shadow-[#1F5C3A]/30"
            >
              Get Started
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F5C3A]/40 text-[#86EFAC]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                >
                  <path d="M12 21s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40">Our Mission</p>
                <p className="text-sm font-medium text-white/80">
                  A sustainable tomorrow
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-white/45">
            &copy; {currentYear} ZeroWaste. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-xs text-white/45 transition-colors hover:text-[#86EFAC]"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className="text-xs text-white/45 transition-colors hover:text-[#86EFAC]"
            >
              Contact
            </Link>

            <Link
              href="/"
              className="text-xs text-white/45 transition-colors hover:text-[#86EFAC]"
            >
              Home
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
