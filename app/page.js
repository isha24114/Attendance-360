import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShapeImagePanel from "@/components/ShapeImagePanel";

/* ---- Icons ---- */
function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
    </svg>
  );
}
function IconCamera() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}
function IconFace() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}
function IconAlert() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
function IconDash() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}
function IconSync() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconDoc() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}
function IconX() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

/* ---- Exact content data ---- */
const PROBLEMS = [
  "Proxy attendance and register manipulation",
  "No real-time visibility for admins or management",
  "Delayed reporting to parents, HR, or leadership",
  "Traditional biometric systems need new devices installed at every single gate",
];

const STEPS = [
  { num: "1", title: "Connect", body: "We integrate with your existing CCTV network. No new cameras needed." },
  { num: "2", title: "Register", body: "Students, staff, or employees are enrolled once with a quick face profile." },
  { num: "3", title: "Recognize", body: "The system marks attendance automatically as people pass through camera zones, and flags any unregistered face instantly." },
  { num: "4", title: "Sync", body: "Attendance data flows straight into your admin dashboard and your existing ERP/CRM — no double entry." },
];

const FEATURES = [
  { icon: <IconCamera />, text: "Works with your existing cameras — no new hardware investment" },
  { icon: <IconFace />, text: "Real-time face recognition attendance" },
  { icon: <IconFace />, text: "95% recognition accuracy — reliable marking even in real-world campus conditions*" },
  { icon: <IconAlert />, text: "Unregistered face detection & instant alerts — know who shouldn't be there" },
  { icon: <IconDash />, text: "Admin dashboard — daily, weekly, and monthly attendance at a glance" },
  { icon: <IconSync />, text: "ERP/CRM integration — connects to whatever system you already run" },
  { icon: <IconShield />, text: "End-to-end by Krazio — installation, configuration, training, and maintenance" },
  { icon: <IconUsers />, text: "Multi-location support — manage attendance across campuses or branches from one panel" },
  { icon: <IconDoc />, text: "Exportable reports — for management, compliance, or parent communication" },
  { icon: <IconCamera />, text: "Works across varied lighting and camera angles — no need for a fixed pose or distance" },
  { icon: <IconAlert />, text: "Instant alerts via dashboard, email, or WhatsApp/SMS when an unregistered face is detected" },
  { icon: <IconDash />, text: "Late-arrival and early-exit flagging, configurable to your institution's timing rules" },
  { icon: <IconUsers />, text: "Bulk enrollment — onboard an entire class, department, or workforce in one go" },
  { icon: <IconSync />, text: "Cloud-based access — check attendance from any device, anywhere" },
  { icon: <IconShield />, text: "Role-based access — separate views for admins, teachers/HR, and management" },
  { icon: <IconDoc />, text: "Offline buffering — attendance keeps recording locally and syncs once network is restored" },
  { icon: <IconCamera />, text: "Scalable — add more cameras, locations, or people without re-architecting anything" },
  { icon: <IconSync />, text: "API access — for custom integrations beyond standard ERP/CRM connectors" },
  { icon: <IconShield />, text: "Secure & encrypted data handling, aligned with applicable data protection law" },
];

const AUDIENCES = [
  { title: "Schools & Colleges", body: "sync attendance with your existing school ERP", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" },
  { title: "Corporate Offices", body: "replace punch machines and proxy swipes", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" },
  { title: "Factories & Warehouses", body: "track shift attendance across multiple gates", img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80" },
  { title: "Gated Campuses & Institutions", body: "monitor movement and access in real time", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80" },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden min-h-[calc(100vh-72px)]">
          {/* Background bubbles */}
          <div className="bubble anim-float-a anim-pulse" style={{ width: 320, height: 320, top: "-5%", right: "-3%", background: "radial-gradient(circle, rgba(185,183,255,0.5) 0%, rgba(185,183,255,0) 68%)" }} />
          <div className="bubble anim-float-b" style={{ width: 200, height: 200, top: "50%", left: "-4%", background: "radial-gradient(circle, rgba(133,130,242,0.25) 0%, transparent 70%)" }} />
          <div className="bubble anim-float-c anim-pulse" style={{ width: 140, height: 140, top: "18%", left: "30%", background: "radial-gradient(circle, rgba(78,70,215,0.1) 0%, transparent 70%)" }} />
          <div className="bubble anim-float-a" style={{ width: 100, height: 100, bottom: "10%", right: "28%", background: "radial-gradient(circle, rgba(185,183,255,0.4) 0%, transparent 70%)", animationDelay: "1.2s" }} />
          <div className="bubble anim-float-b anim-pulse" style={{ width: 70, height: 70, top: "65%", left: "18%", background: "radial-gradient(circle, rgba(133,130,242,0.2) 0%, transparent 70%)", animationDelay: "0.8s" }} />

          {/* Brand shapes */}
          <div className="shape-deco shape-star anim-shape" style={{ width: 70, height: 70, top: "16%", left: "10%" }} />
          <div className="shape-deco shape-diamond anim-shape-alt" style={{ width: 52, height: 52, top: "68%", right: "14%" }} />
          <div className="shape-deco shape-star anim-shape-alt" style={{ width: 40, height: 40, bottom: "18%", left: "20%" }} />
          <div className="shape-deco shape-diamond anim-shape" style={{ width: 44, height: 44, top: "38%", right: "6%", animationDelay: "2s" }} />

          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-20">
              <div className="anim-fade-up">
                <p className="eyebrow mb-5">A Krazio Cloud Product</p>
                <h1 className="display-hero mb-5">Attendance 360</h1>
                <p className="text-xl md:text-[1.35rem] font-semibold text-[var(--color-ink)] leading-snug mb-4 max-w-md">
                  AI-powered attendance tracking on the cameras you already have.
                </p>
                <p className="section-lead mb-8">
                  No new hardware. No manual registers. Just real-time attendance, synced straight to your ERP or CRM.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/book-a-demo" className="btn-primary">
                    Book a Free Demo <IconArrow />
                  </Link>
                  <Link href="/become-a-partner" className="btn-secondary">
                    Become a Partner
                  </Link>
                </div>
                <p className="mt-6 text-sm text-[var(--color-muted)]">
                  Schools · Universities · Corporates · Manufacturing · Campuses
                </p>
              </div>

              {/* Hero visual + photo card */}
              <div className="relative flex items-center justify-center lg:justify-end anim-fade-up" style={{ animationDelay: "0.12s" }}>
<<<<<<< HEAD
                <div className="orbit-ring anim-orbit hidden md:block" style={{ width: 440, height: 210, top: "48%", left: "50%", marginLeft: -220, marginTop: -105 }} />
                <div className="orbit-ring anim-orbit-rev hidden md:block" style={{ width: 370, height: 170, top: "50%", left: "50%", marginLeft: -185, marginTop: -85, borderColor: "var(--color-primary-pale)", opacity: 0.35 }} />

                <div className="absolute hidden md:block anim-float-c" style={{ top: "22%", right: "4%", width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #8582F2, #4E46D7)", boxShadow: "0 4px 16px rgba(78,70,215,0.4)" }} />
                <div className="absolute hidden md:block anim-float-a" style={{ bottom: "18%", left: "2%", width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #B9B7FF, #8582F2)", boxShadow: "0 4px 12px rgba(133,130,242,0.35)" }} />

                <div className="hero-photo-card relative overflow-hidden">
                  <div className="absolute inset-0">
                    <Image
                      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80"
                      alt="Modern workplace team"
                      fill
                      className="object-cover opacity-40"
                      sizes="440px"
                      priority
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(78,70,215,0.75) 0%, rgba(64,60,181,0.88) 100%)" }} />
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10">
                    <div className="relative w-36 h-36 md:w-40 md:h-40 rounded-full border-2 border-white/30 flex items-center justify-center mb-5 backdrop-blur-sm bg-white/5">
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-white/40 flex items-center justify-center">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                          <circle cx="24" cy="24" r="14" stroke="white" strokeWidth="2" opacity="0.95" />
                          <circle cx="24" cy="24" r="7" stroke="white" strokeWidth="1.8" opacity="0.75" />
                          <circle cx="24" cy="24" r="2.5" fill="white" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-white text-center text-sm font-semibold tracking-wide">Live face recognition</p>
                    <p className="text-white/55 text-center text-xs mt-1">on your existing CCTV</p>
                  </div>
                  <div className="absolute left-10 right-10 h-[2px] anim-scan z-20" style={{ background: "linear-gradient(90deg, transparent, #B9B7FF, transparent)", boxShadow: "0 0 14px rgba(185,183,255,0.9)" }} />
=======
                <div className="axis-3d hidden md:block">
                  <div className="axis-ring-3d" />

                  {/* Photo 1 */}
                  <div className="axis-spinner-3d" style={{ animationDelay: "0s" }}>
                    <div className="axis-item-3d" style={{ animationDelay: "0s" }}>
                      <div className="axis-item-inner">
                        <Image src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" alt="Avatar 1" width={48} height={48} className="rounded-full shadow-lg border-2 border-white object-cover w-full h-full" />
                      </div>
                    </div>
                  </div>

                  {/* Photo 2 */}
                  <div className="axis-spinner-3d" style={{ animationDelay: "-8s" }}>
                    <div className="axis-item-3d" style={{ animationDelay: "-8s" }}>
                      <div className="axis-item-inner">
                        <Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="Avatar 2" width={48} height={48} className="rounded-full shadow-lg border-2 border-white object-cover w-full h-full" />
                      </div>
                    </div>
                  </div>

                  {/* Photo 3 */}
                  <div className="axis-spinner-3d" style={{ animationDelay: "-16s" }}>
                    <div className="axis-item-3d" style={{ animationDelay: "-16s" }}>
                      <div className="axis-item-inner">
                        <Image src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80" alt="Avatar 3" width={48} height={48} className="rounded-full shadow-lg border-2 border-white object-cover w-full h-full" />
                      </div>
                    </div>
                  </div>
                  {/* Center Image intersecting the ring in 3D */}
                  <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[480px] flex items-center justify-center" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-68deg) rotateZ(12deg)' }}>
                    <div className="relative w-full h-full pointer-events-auto flex justify-center scale-[1.2] md:scale-[1.25]">
                      {/* Solid Blue Arch Background (Proper semi-circle, lowered so head is outside) */}
                      <div className="absolute top-[140px] bottom-0 w-[320px] bg-[#065BAA] shadow-xl" style={{ borderRadius: '160px 160px 24px 24px' }} />

                      {/* Girl Image (Scaled to break out of sides) */}
                      <div className="absolute inset-0 z-10">
                        <Image
                          src="/girl-removebg-preview.png"
                          alt="Hero"
                          fill
                          className="object-contain object-bottom scale-[1.2] origin-bottom"
                          unoptimized
                          priority
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative floating blobs behind everything */}
                <div className="absolute hidden md:block anim-float-c z-0" style={{ top: "22%", right: "4%", width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #8582F2, #4E46D7)", opacity: 0.5 }} />
                <div className="absolute hidden md:block anim-float-a z-0" style={{ bottom: "18%", left: "2%", width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #B9B7FF, #8582F2)", opacity: 0.5 }} />

                {/* Mobile fallback (since axis-3d is hidden on md) */}
                <div className="relative overflow-visible md:hidden w-[320px] h-[400px] mx-auto mt-0 flex justify-center scale-[1.15]">
                  {/* Solid Blue Arch Background (Proper semi-circle, lowered so head is outside) */}
                  <div className="absolute top-[110px] bottom-0 w-[280px] bg-[#065BAA] shadow-xl" style={{ borderRadius: '140px 140px 20px 20px' }} />

                  {/* Girl Image (Scaled to break out of sides) */}
                  <div className="absolute inset-0 z-10">
                    <Image
                      src="/girl-removebg-preview.png"
                      alt="Hero"
                      fill
                      className="object-contain object-bottom scale-[1.2] origin-bottom"
                      unoptimized
                      priority
                    />
                  </div>
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== TRUST BAR ===================== */}
        <section className="trust-bar">
          <div className="container-site py-6 md:py-7">
            <p className="text-center text-sm md:text-[15px] text-[var(--color-muted)] leading-relaxed max-w-3xl mx-auto">
              Built by Krazio Cloud — 10+ years in technology, 60+ engineers, ISO-certified, clients across 15+ countries.
            </p>
          </div>
        </section>

        {/* ===================== PROBLEM + IMAGE ===================== */}
        <section className="section-y relative overflow-hidden">
          <div className="bubble anim-float-b" style={{ width: 240, height: 240, top: "5%", right: "-5%", background: "radial-gradient(circle, rgba(185,183,255,0.35) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-diamond anim-shape" style={{ width: 72, height: 72, bottom: "12%", left: "3%" }} />

          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="eyebrow mb-3">The Problem</p>
                <h2 className="section-title mb-8">
                  Manual attendance is slow, easy to fake, and impossible to track in real time.
                </h2>
                <div className="flex flex-col gap-3">
                  {PROBLEMS.map((item) => (
                    <div key={item} className="card p-5 flex gap-4 items-start">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-primary)]">
                        <IconX />
                      </span>
                      <p className="text-[15px] text-[var(--color-ink)] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image panel — HRS style rounded card */}
              <div className="relative">
<<<<<<< HEAD
                  <div className="relative w-full aspect-[4/5] max-w-[460px] mx-auto lg:ml-auto overflow-hidden" style={{ borderRadius: "40% 40% 24px 24px" }}>
=======
                <div className="relative w-full aspect-[4/5] max-w-[420px] mx-auto lg:ml-auto overflow-hidden" style={{ borderRadius: "40% 40% 24px 24px" }}>
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
                  <Image
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80"
                    alt="Campus corridor cameras"
                    fill
                    className="object-cover"
                    sizes="420px"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(22,23,27,0.35) 0%, transparent 50%)" }} />
                </div>
                {/* Floating accent bubble on image */}
                <div className="absolute -bottom-4 -left-4 md:left-0 card px-5 py-3 flex items-center gap-3 shadow-lg">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-surface)] text-[var(--color-primary)]">
                    <IconAlert />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">Proxy risk</p>
                    <p className="text-xs text-[var(--color-muted)]">Still relying on registers?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== SOLUTION + IMAGE ===================== */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-a anim-pulse" style={{ width: 200, height: 200, bottom: "-30px", left: "-30px", background: "radial-gradient(circle, rgba(185,183,255,0.4) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape-alt" style={{ width: 56, height: 56, top: "15%", right: "8%" }} />

          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Image left */}
              <div className="relative order-2 lg:order-1">
                <div className="relative w-full aspect-[5/4] overflow-hidden rounded-[28px] shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=80"
                    alt="AI computer vision technology"
                    fill
                    className="object-cover"
                    sizes="560px"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(78,70,215,0.15) 0%, transparent 60%)" }} />
                </div>
                <div className="absolute -top-3 -right-3 md:top-4 md:right-4 card px-4 py-2.5 flex items-center gap-2 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-semibold text-[var(--color-ink)]">Live recognition</span>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <p className="eyebrow mb-3">The Solution</p>
                <h2 className="section-title mb-5">
                  One AI layer. Your existing cameras. Zero new hardware.
                </h2>
                <p className="section-lead mb-8">
                  Attendance 360 plugs into the CCTV you already have — at gates, corridors, classrooms, or entry points — and turns it into a live attendance system. No new cameras, no new wiring, no disruption to your campus or facility.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "0", label: "New cameras needed" },
                    { value: "95%", label: "Recognition accuracy*" },
                    { value: "Real-time", label: "Attendance sync" },
                    { value: "1", label: "AI layer on top" },
                  ].map((s) => (
                    <div key={s.label} className="card p-4 text-center">
                      <p className="text-xl md:text-2xl font-bold text-[var(--color-primary)] mb-0.5 tracking-tight">{s.value}</p>
                      <p className="text-xs text-[var(--color-muted)]">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== HOW IT WORKS ===================== */}
        <section className="section-y relative overflow-hidden">
          <div className="bubble anim-float-c" style={{ width: 180, height: 180, top: "20%", left: "40%", background: "radial-gradient(circle, rgba(133,130,242,0.12) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape" style={{ width: 50, height: 50, bottom: "10%", right: "5%" }} />

          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">How It Works</p>
              <h2 className="section-title">Four steps from cameras to live attendance.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step) => (
                <div key={step.num} className="card p-7 flex flex-col gap-5">
                  <span className="step-num">{step.num}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-ink)] mb-2">{step.title}</h3>
                    <p className="text-[15px] text-[var(--color-muted)] leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

<<<<<<< HEAD
        {/* ===================== MID IMAGE BAND (HRS-style Overflow Banner) ===================== */}
        <section className="relative py-14 md:py-20 lg:py-24 bg-[var(--color-bg)] overflow-visible">
          <div
            className="w-full relative shadow-sm pb-16 md:pb-20 lg:pb-24"
            style={{ background: "linear-gradient(145deg, #4E46D7 0%, #3B34AC 100%)" }}
          >
            {/* Subtle background ambient bubbles */}
            <div className="bubble" style={{ width: 300, height: 300, top: "-40%", left: "4%", background: "radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 70%)" }} />
            <div className="bubble" style={{ width: 240, height: 240, bottom: "-30%", right: "38%", background: "radial-gradient(circle, rgba(185,183,255,0.12) 0%, transparent 70%)" }} />

            <div className="container-site relative z-10 py-10 md:py-14 lg:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left Column: Adjusted Text */}
                <div className="lg:col-span-7 flex flex-col justify-center text-left py-2">
                  <p className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#B9B7FF] mb-3.5">
                    Why it matters
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-white leading-[1.14] mb-4 tracking-tight">
                    Real-time attendance.<br className="hidden sm:inline" /> Zero new hardware.
                  </h2>
                  <p className="text-white/85 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                    Attendance 360 turns the cameras you already own into a live attendance system — with unregistered-face alerts and ERP sync built in.
                  </p>
                  <div className="flex flex-wrap gap-4 items-center">
                    <Link
                      href="/book-a-demo"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[var(--color-primary)] font-bold text-[15px] shadow-lg shadow-black/15 hover:bg-[#F0EFFF] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                    >
                      Book a Free Demo <IconArrow />
                    </Link>
                    <Link
                      href="/become-a-partner"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/80 text-white font-semibold text-[15px] hover:bg-white/10 hover:border-white transition-all duration-200"
                    >
                      Become a Partner
                    </Link>
                  </div>
                </div>

                {/* Right Column: Prominent Overhanging Image with HRS-style curve */}
                <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-4 lg:mt-0">
                  <div className="relative w-full max-w-[460px] lg:max-w-[500px] -mt-4 sm:-mt-6 lg:-mt-32 lg:-mb-24">
                    {/* Main Image Frame with large top-right rounded corner */}
                    <div className="relative w-full h-[440px] sm:h-[520px] lg:h-[580px] rounded-3xl rounded-tr-[110px] lg:rounded-tr-[140px] overflow-hidden shadow-2xl ring-4 ring-white/15 bg-white">
                      <Image
                        src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1000&q=80"
                        alt="Security and workplace attendance supervisor"
                        fill
                        className="object-cover object-top"
                        sizes="(min-width: 1024px) 460px, 90vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>

=======
        {/* ===================== MID IMAGE BAND (HRS-style) ===================== */}
        <section className="relative overflow-hidden py-0" style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)" }}>
          <div className="container-site py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="flex flex-col justify-center order-1">
                <p className="text-sm font-semibold tracking-[0.14em] uppercase text-[#B9B7FF] mb-4">Why it matters</p>
                <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4 tracking-tight">
                  Real-time attendance. Zero new hardware.
                </h2>
                <p className="text-white/70 text-[15px] leading-relaxed mb-8 max-w-md">
                  Attendance 360 turns the cameras you already own into a live attendance system — with unregistered-face alerts and ERP sync built in.
                </p>
                <Link href="/book-a-demo" className="btn-primary !bg-white !text-[var(--color-primary)] hover:!bg-[#F0EFFF] self-start !shadow-none">
                  Book a Free Demo <IconArrow />
                </Link>
              </div>
              <div className="order-2">
                <ShapeImagePanel
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80"
                  alt="Security and monitoring technology"
                />
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FEATURES ===================== */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-a" style={{ width: 160, height: 160, top: "8%", right: "4%", background: "radial-gradient(circle, rgba(133,130,242,0.15) 0%, transparent 70%)" }} />
          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">Features</p>
              <h2 className="section-title">Everything you need for modern attendance.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {FEATURES.map((f, i) => (
                <div key={i} className="card p-5 flex gap-4 items-start">
                  <span className="icon-circle">{f.icon}</span>
                  <p className="text-[14.5px] text-[var(--color-ink)] leading-relaxed pt-1">{f.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-[var(--color-muted)] max-w-2xl leading-relaxed">
              *Accuracy figures are based on standard deployment conditions (adequate lighting, camera placement per Krazio&apos;s installation guidelines) and may vary by site.
            </p>
          </div>
        </section>

        {/* ===================== WHO IT'S FOR — with images ===================== */}
        <section className="section-y relative overflow-hidden">
          <div className="shape-deco shape-diamond anim-shape" style={{ width: 64, height: 64, top: "12%", right: "6%" }} />
          <div className="bubble anim-float-b anim-pulse" style={{ width: 180, height: 180, bottom: "5%", left: "2%", background: "radial-gradient(circle, rgba(185,183,255,0.3) 0%, transparent 70%)" }} />

          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">Who It&apos;s For</p>
              <h2 className="section-title">Built for the places where attendance matters most.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AUDIENCES.map((a) => (
                <div key={a.title} className="card overflow-hidden flex flex-col group">
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={a.img}
                      alt={a.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="280px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  <div className="p-5 flex flex-col gap-1.5">
                    <h3 className="text-[16px] font-bold text-[var(--color-ink)]">{a.title}</h3>
                    <p className="text-[14px] text-[var(--color-muted)] leading-relaxed">{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== WHY KRAZIO ===================== */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-a anim-pulse" style={{ width: 220, height: 220, bottom: "0%", right: "8%", background: "radial-gradient(circle, rgba(185,183,255,0.3) 0%, transparent 70%)" }} />
          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="eyebrow mb-3">Why Krazio</p>
                <h2 className="section-title mb-5">
                  Backed by a company that has been building this for over 10 years.
                </h2>
                <p className="section-lead">
                  Attendance 360 is built and supported by Krazio Cloud, an ISO-certified technology company with computer vision deployments across schools, smart campuses, and enterprises in 15+ countries. From the first camera check to ongoing maintenance, one team owns the entire lifecycle — installation, integration, training, and support.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "10+", label: "Years in technology" },
                  { value: "60+", label: "Engineers" },
                  { value: "15+", label: "Countries" },
                  { value: "ISO", label: "Certified" },
                ].map((s) => (
                  <div
                    key={s.label}
<<<<<<< HEAD
                    className="rounded-[20px] p-5 sm:p-7 md:p-8 text-center transition-transform hover:-translate-y-1 duration-300"
                    style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)" }}
                  >
                    <p className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">{s.value}</p>
                    <p className="text-sm md:text-base text-white/65">{s.label}</p>
=======
                    className="rounded-[20px] p-6 text-center transition-transform hover:-translate-y-1 duration-300"
                    style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)" }}
                  >
                    <p className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">{s.value}</p>
                    <p className="text-sm text-white/65">{s.label}</p>
>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FINAL CTA — HRS orange-style band ===================== */}
        <section className="relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
            <div className="flex flex-col justify-center px-8 md:px-14 lg:px-16 py-16 relative overflow-hidden" style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)" }}>
              <div className="shape-deco shape-star anim-shape" style={{ width: 80, height: 80, top: "12%", right: "10%", backgroundColor: "#B9B7FF", opacity: 0.2 }} />
              <div className="shape-deco shape-diamond anim-shape-alt" style={{ width: 50, height: 50, bottom: "18%", left: "8%", backgroundColor: "#8582F2", opacity: 0.2 }} />
              <div className="bubble anim-float-c" style={{ width: 120, height: 120, top: "40%", right: "15%", background: "radial-gradient(circle, rgba(185,183,255,0.25) 0%, transparent 70%)" }} />

              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl lg:text-[2.1rem] font-bold text-white tracking-tight leading-tight max-w-md mb-4">
                  See it working on your own cameras.
                </h2>
                <p className="text-white/70 text-[15px] md:text-base max-w-md mb-8 leading-relaxed">
                  Book a free demo — we&apos;ll show you Attendance 360 live, on a setup similar to yours.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/book-a-demo" className="btn-primary !bg-white !text-[var(--color-primary)] hover:!bg-[#F0EFFF] !shadow-none">
                    Book a Free Demo <IconArrow />
                  </Link>
                  <Link href="/become-a-partner" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white font-semibold text-[0.9375rem] hover:bg-white/10 transition-colors">
                    Become a Partner
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative min-h-[300px] lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&q=80"
                alt="Professional ready for the future"
                fill
                className="object-cover object-top"
                sizes="50vw"
              />
              {/* Soft purple overlay edge */}
              <div className="absolute inset-0 lg:bg-gradient-to-r from-[#403CB5]/30 to-transparent" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
