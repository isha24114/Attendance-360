"use client";

import { useState } from "react";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Book a Demo", href: "/book-a-demo" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "Contact Us", href: "/contact" },
];

function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="23" fill="url(#lg)" />
      <circle cx="24" cy="24" r="14" stroke="white" strokeWidth="2.2" opacity="0.9" />
      <circle cx="24" cy="24" r="7" stroke="white" strokeWidth="2" opacity="0.7" />
      <circle cx="24" cy="24" r="2.5" fill="white" />
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="48" y2="48">
          <stop stopColor="#8582F2" />
          <stop offset="0.5" stopColor="#4E46D7" />
          <stop offset="1" stopColor="#403CB5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-bg)]/85 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="container-site flex items-center justify-between h-[72px]">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <LogoMark size={36} />
          <span className="font-bold text-[var(--color-ink)] text-[17px] tracking-tight leading-none">
            Attendance
            <span className="text-[var(--color-primary)]">360</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/book-a-demo" className="btn-primary text-sm !py-2.5 !px-5">
            Book a Free Demo
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-ink)]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-bg)]">
          <nav className="container-site flex flex-col py-4 gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-[15px] font-medium text-[var(--color-ink)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book-a-demo" className="btn-primary mt-3 text-center" onClick={() => setOpen(false)}>
              Book a Free Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
