"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Book a Demo", href: "/book-a-demo" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#16171B]/95 backdrop-blur-md border-b border-white/10">
      <div className="container-site flex items-center justify-between h-[80px]">
        <Link href="/" className="flex items-center shrink-0">
          <Image 
            src="/Attendance360 logo.svg" 
            alt="Attendance 360" 
            width={120} 
            height={120} 
            className="h-16 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-white/70 hover:text-white transition-colors"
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
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white"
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
        <div className="lg:hidden border-t border-white/10 bg-[#16171B]">
          <nav className="container-site flex flex-col py-4 gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-[15px] font-medium text-white/90"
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
