/**
 * Attendance 360 logo mark — aperture / shutter style matching brand banner
 */
export default function Logo({ className = "w-10 h-10", showWordmark = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className.includes("w-") ? "" : ""}`}>
      <svg
        className={className.includes("w-") || className.includes("h-") ? className : "logo-mark"}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* Outer ring */}
        <circle cx="32" cy="32" r="30" fill="url(#logoGrad)" />
        {/* Inner hex / aperture blades suggestion */}
        <circle cx="32" cy="32" r="18" fill="#16171B" opacity="0.35" />
        <circle cx="32" cy="32" r="10" fill="none" stroke="#B9B7FF" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="4.5" fill="#F7F7FB" />
        {/* Blade hints */}
        <path
          d="M32 14 L36 26 L32 22 L28 26 Z"
          fill="#B9B7FF"
          opacity="0.7"
        />
        <path
          d="M50 32 L38 36 L42 32 L38 28 Z"
          fill="#8582F2"
          opacity="0.7"
        />
        <path
          d="M32 50 L28 38 L32 42 L36 38 Z"
          fill="#B9B7FF"
          opacity="0.55"
        />
        <path
          d="M14 32 L26 28 L22 32 L26 36 Z"
          fill="#8582F2"
          opacity="0.55"
        />
        <defs>
          <linearGradient id="logoGrad" x1="8" y1="8" x2="56" y2="56">
            <stop stopColor="#8582F2" />
            <stop offset="0.45" stopColor="#4E46D7" />
            <stop offset="1" stopColor="#403CB5" />
          </linearGradient>
        </defs>
      </svg>
      {showWordmark && (
        <span className="font-bold text-[var(--color-ink)] text-lg tracking-tight leading-none">
          Attendance
          <span className="text-[var(--color-primary)]">360</span>
        </span>
      )}
    </span>
  );
}
