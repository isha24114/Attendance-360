"use client";

import { useState } from "react";
<<<<<<< HEAD
=======
import Image from "next/image";
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Book a Demo", href: "/book-a-demo" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "Contact Us", href: "/contact" },
];

<<<<<<< HEAD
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

=======
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
<<<<<<< HEAD
    <header className="sticky top-0 z-50 bg-[var(--color-bg)]/85 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="container-site flex items-center justify-between h-[80px]">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <LogoMark size={40} />
          <span className="font-bold text-[var(--color-ink)] text-[18px] tracking-tight leading-none">
            Attendance
            <span className="text-[var(--color-primary)]">360</span>
          </span>
=======
    <header className="sticky top-0 z-50 bg-[#16171B]/95 backdrop-blur-md border-b border-white/10">
      <div className="container-site flex items-center justify-between h-[80px]">
        <Link href="/" className="flex items-center shrink-0">
          <Image 
            src="/logo.png" 
            alt="Attendance 360" 
            width={120} 
            height={120} 
            className="h-16 w-auto object-contain"
            priority
          />
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
<<<<<<< HEAD
              className="text-[16px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
=======
              className="text-[15px] font-medium text-white/70 hover:text-white transition-colors"
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
<<<<<<< HEAD
          <Link href="/book-a-demo" className="btn-primary !py-3 !px-6">
=======
          <Link href="/book-a-demo" className="btn-primary text-sm !py-2.5 !px-5">
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
            Book a Free Demo
          </Link>
        </div>

        <button
          type="button"
<<<<<<< HEAD
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-ink)]"
=======
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white"
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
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
<<<<<<< HEAD
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-bg)]">
=======
        <div className="lg:hidden border-t border-white/10 bg-[#16171B]">
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
          <nav className="container-site flex flex-col py-4 gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
<<<<<<< HEAD
                className="py-3 text-[16px] font-medium text-[var(--color-ink)]"
=======
                className="py-3 text-[15px] font-medium text-white/90"
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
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
