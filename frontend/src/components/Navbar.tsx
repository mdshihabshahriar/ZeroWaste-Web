'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/browse', label: 'Browse food' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/about', label: 'About' },
];


export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(href + '/');

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const link = `rounded-lg px-3 py-2 text-sm font-medium transition-colors `;
  const linkIdle =
    'text-black hover:bg-white/60 hover:text-[#28734F]';
  const linkActive = 'text-[#28734F] border-b-2 border-[#28734F]';

  return (
    <header className="sticky top-0 z-50 w-full">

      <div className="w-full border-b border-white/60 bg-white/55 shadow-lg shadow-[#1F5C3A]/5 backdrop-blur-xl backdrop-saturate-150">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex h-16 items-center gap-6">

            <Link
              href="/"
              className={`flex shrink-0 items-center gap-2 rounded-md`}
            >
              <Image
                src="/assets/logo.png"
                alt="ZeroWaste logo"
                width={150}
                height={150}
                className="h-auto w-30 sm:w-35"
              />
            </Link>

            <nav
              className="hidden flex-1 items-center justify-center gap-1 md:flex"
              aria-label="Main"
            >
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`${link} ${
                    isActive(l.href) ? linkActive : linkIdle
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2">

              <Link
                href="/login"
                className={`hidden h-9 items-center rounded-lg px-3 text-sm font-medium text-[#28734F] transition-colors hover:bg-[#28734F] hover:text-white sm:flex border-round-lg border border-[#28734F]`}
              >
                Login
              </Link>

              <Link
                href="/register"
                className={`flex h-9 items-center rounded-lg border-round-lg border border-[#28734F] px-4 text-sm font-semibold text-[#28734F] transition-colors hover:bg-[#28734F] hover:text-white`}
              >
                Register
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-[#14231A] transition-colors hover:bg-white/60 md:hidden`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {open && (
            <nav
              className="flex flex-col gap-1 border-t border-white/60 py-3 md:hidden"
              aria-label="Mobile"
            >
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`${link} ${
                    isActive(l.href) ? linkActive : linkIdle
                  }`}
                >
                  {l.label}
                </Link>
              ))}

              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className={`${link} ${linkIdle} sm:hidden`}
              >
                Login
              </Link>
            </nav>
          )}

        </div>
      </div>
    </header>
  );
}