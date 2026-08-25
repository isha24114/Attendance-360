<<<<<<< HEAD
=======
import Image from "next/image";
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
import Link from "next/link";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Book a Demo", href: "/book-a-demo" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer style={{ background: "linear-gradient(160deg, #16171B 0%, #2a2680 100%)" }} className="text-white">
      <div className="container-site py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
<<<<<<< HEAD
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" aria-hidden>
                <circle cx="24" cy="24" r="23" fill="url(#flg)" />
                <circle cx="24" cy="24" r="14" stroke="white" strokeWidth="2.2" opacity="0.9" />
                <circle cx="24" cy="24" r="7" stroke="white" strokeWidth="2" opacity="0.7" />
                <circle cx="24" cy="24" r="2.5" fill="white" />
                <defs>
                  <linearGradient id="flg" x1="0" y1="0" x2="48" y2="48">
                    <stop stopColor="#8582F2" />
                    <stop offset="0.5" stopColor="#4E46D7" />
                    <stop offset="1" stopColor="#403CB5" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-bold text-lg tracking-tight">
                Attendance<span className="text-[#B9B7FF]">360</span>
              </span>
=======
              <Image 
                src="/logo.png" 
                alt="Attendance 360" 
                width={120} 
                height={120} 
                className="h-16 w-auto object-contain" 
              />
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
            </div>
            <p className="text-sm text-white/55 leading-relaxed">
              Attendance 360 — A Krazio Cloud Company
            </p>
            <p className="text-xs text-white/40 mt-2">An Enterprises Company of krazio</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/65 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-sm text-white/40">
            © 2026 Krazio Cloud Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
