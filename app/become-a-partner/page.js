"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageTransition from "@/components/ImageTransition";

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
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
function IconTrendUp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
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
function IconRefresh() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}
function IconMegaphone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l19-9-9 19-2-8-8-2z" />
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
function IconCode() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function IconBriefcase() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
function IconDollar() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

const WHY_PARTNER = [
  { icon: <IconCamera />, title: "Zero-hardware pitch", body: "An easy sell, since clients do not need to invest in new cameras - just plug into what they already have." },
  { icon: <IconTrendUp />, title: "High-demand category", body: "Every school, office, and factory needs better attendance tracking. The market is already there." },
  { icon: <IconShield />, title: "Full technical backing", body: "Krazio handles installation, integration, training, and ongoing support so you focus on selling." },
  { icon: <IconRefresh />, title: "Recurring revenue", body: "Subscription-based model means ongoing commissions, not one-time deals. Grow a real book of business." },
  { icon: <IconMegaphone />, title: "Marketing support", body: "Collateral, demo access, and co-branded material provided to help you close deals faster." },
];

const WHO_CAN_PARTNER = [
  { icon: <IconCode />, title: "System Integrators & IT Resellers" },
  { icon: <IconBriefcase />, title: "ERP/CRM Vendors", sub: "Bundle attendance into your existing product" },
  { icon: <IconUsers />, title: "Education Consultants & School Solution Providers" },
  { icon: <IconCamera />, title: "Security & CCTV Installation Companies" },
  { icon: <IconDollar />, title: "Independent Sales Consultants / Referral Partners" },
];

const PARTNER_MODELS = [
  { num: "1", title: "Referral Partner", body: "Introduce us to a client, we close and deliver. You earn a referral commission with zero delivery overhead.", tag: "Easiest to start", tagBg: "#d1fae5", tagColor: "#065f46" },
  { num: "2", title: "Reseller Partner", body: "You pitch, quote, and close under your brand. Krazio delivers and supports. Margin-based earnings with full brand control.", tag: "Most popular", tagBg: "#f0efff", tagColor: "#4e46d7" },
  { num: "3", title: "Technology / Integration Partner", body: "For ERP/CRM and CCTV companies who want to bundle Attendance 360 natively into their own product.", tag: "For tech companies", tagBg: "#fef3c7", tagColor: "#92400e" },
];

const HOW_IT_WORKS = [
  { num: "1", title: "Apply", body: "Tell us about your business and the market you serve." },
  { num: "2", title: "Onboard", body: "Get trained on the product, pricing, and pitch with our team." },
  { num: "3", title: "Sell", body: "Use our collateral, demo access, and support to close deals." },
  { num: "4", title: "Earn", body: "Get paid on every deal, with ongoing support from Krazio." },
];

const BUSINESS_TYPES = ["System Integrator", "ERP/CRM Vendor", "Education Consultant", "CCTV/Security Company", "Independent Consultant", "Other"];
const PARTNER_MODEL_OPTIONS = ["Referral Partner", "Reseller Partner", "Technology / Integration Partner"];

export default function BecomeAPartnerPage() {
  const [form, setForm] = useState({ name: "", company: "", website: "", email: "", phone: "", city: "", businessType: BUSINESS_TYPES[0], markets: "", partnerModel: PARTNER_MODEL_OPTIONS[0], clientBase: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.company.trim()) next.company = "Please enter your company name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Invalid email format.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 900);
  }

  const ic = "w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]";

  return (
    <>
      <Header />
      <main>

        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="bubble anim-float-a anim-pulse" style={{ width: 320, height: 320, top: "-8%", right: "-4%", background: "radial-gradient(circle, rgba(185,183,255,0.5) 0%, rgba(185,183,255,0) 68%)" }} />
          <div className="bubble anim-float-b" style={{ width: 180, height: 180, top: "50%", left: "-4%", background: "radial-gradient(circle, rgba(133,130,242,0.22) 0%, transparent 70%)" }} />
          <div className="bubble anim-float-c anim-pulse" style={{ width: 120, height: 120, top: "20%", left: "35%", background: "radial-gradient(circle, rgba(78,70,215,0.1) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape" style={{ width: 60, height: 60, top: "18%", left: "9%" }} />
          <div className="shape-deco shape-star anim-shape-alt" style={{ width: 44, height: 44, bottom: "16%", right: "10%" }} />
          <div className="container-site relative z-10">
            <div className="max-w-3xl py-16 lg:py-20 anim-fade-up">
              <p className="eyebrow mb-5">Become a Partner</p>
              <h1 className="display-hero mb-5">Partner With Attendance 360</h1>
              <p className="section-lead mb-8">Bring AI attendance tracking to your market. We handle the tech — you bring the relationships.</p>
              <div className="flex flex-wrap gap-3">
                <a href="#partner-form" className="btn-primary">Apply to Partner <IconArrow /></a>
                <Link href="/book-a-demo" className="btn-secondary">Book a Demo First</Link>
              </div>
            </div>
          </div>
        </section>

        {/* WHY PARTNER WITH US */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-b" style={{ width: 220, height: 220, top: "5%", right: "-4%", background: "radial-gradient(circle, rgba(185,183,255,0.3) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape" style={{ width: 64, height: 64, bottom: "10%", left: "4%" }} />
          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">Why Partner</p>
              <h2 className="section-title">Why Partner With Us</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_PARTNER.map((item, i) => (
                <div key={i} className="card p-6 flex flex-col gap-4">
                  <span className="icon-circle">{item.icon}</span>
                  <div>
                    <h3 className="text-[16px] font-bold text-[var(--color-ink)] mb-1.5">{item.title}</h3>
                    <p className="text-[14.5px] text-[var(--color-muted)] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO CAN PARTNER */}
        <section className="section-y relative overflow-hidden">
          <div className="bubble anim-float-a anim-pulse" style={{ width: 200, height: 200, bottom: "-20px", left: "-20px", background: "radial-gradient(circle, rgba(185,183,255,0.35) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape-alt" style={{ width: 52, height: 52, top: "12%", right: "6%" }} />
          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="eyebrow mb-3">Who It&apos;s For</p>
                <h2 className="section-title mb-8">Who Can Partner</h2>
                <div className="flex flex-col gap-3">
                  {WHO_CAN_PARTNER.map((item, i) => (
                    <div key={i} className="card p-5 flex gap-4 items-center">
                      <span className="icon-circle" style={{ flexShrink: 0 }}>{item.icon}</span>
                      <div>
                        <p className="text-[15px] font-semibold text-[var(--color-ink)]">{item.title}</p>
                        {item.sub && <p className="text-[13px] text-[var(--color-muted)] mt-0.5">{item.sub}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative img-bubble-wrap">
                {/* Large organic blob — teal */}
                <div className="img-bubble-blob anim-blob-morph" style={{ width: 420, height: 420, top: "-20%", left: "-24%", background: "linear-gradient(135deg, rgba(78,205,196,0.35) 0%, rgba(126,221,214,0.12) 55%, transparent 78%)", animationDelay: "0s" }} />
                {/* Medium organic blob — coral */}
                <div className="img-bubble-blob anim-blob-morph-alt" style={{ width: 300, height: 300, bottom: "-6%", right: "-20%", background: "linear-gradient(225deg, rgba(255,107,107,0.3) 0%, rgba(255,180,180,0.1) 55%, transparent 78%)", animationDelay: "2s" }} />
                {/* Accent circle — purple */}
                <div className="img-bubble-circle anim-bubble-drift" style={{ width: 160, height: 160, top: "6%", right: "-6%", background: "radial-gradient(circle, rgba(185,183,255,0.35) 0%, rgba(133,130,242,0.08) 60%, transparent 80%)" }} />
                {/* Glass bubble */}
                <div className="img-bubble-glass anim-bubble-drift-alt" style={{ width: 95, height: 95, top: "-6%", right: "8%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)" }} />
                {/* Orbit ring */}
                <div className="img-bubble-ring anim-ring-spin" style={{ width: 510, height: 510, top: "-28%", left: "-30%", borderColor: "rgba(78,205,196,0.18)" }} />
                {/* Colored dots */}
                <div className="img-bubble-dot anim-dot-pulse" style={{ width: 18, height: 18, top: "2%", right: "1%", background: "linear-gradient(135deg, #FF6B6B, #FFB4B4)", boxShadow: "0 0 12px rgba(255,107,107,0.4)", animationDelay: "0.4s" }} />
                <div className="img-bubble-dot anim-dot-pulse" style={{ width: 14, height: 14, bottom: "10%", left: "-1%", background: "linear-gradient(135deg, #4ECDC4, #7EDDD6)", boxShadow: "0 0 10px rgba(78,205,196,0.4)", animationDelay: "1.2s" }} />
                <div className="img-bubble-dot anim-dot-pulse" style={{ width: 10, height: 10, top: "38%", right: "5%", background: "linear-gradient(135deg, #FFD93D, #FFE88D)", boxShadow: "0 0 8px rgba(255,217,61,0.4)", animationDelay: "2s" }} />

                <div className="relative w-full aspect-[4/5] max-w-[420px] mx-auto lg:ml-auto overflow-hidden" style={{ borderRadius: "40% 40% 24px 24px" }}>
                  <ImageTransition
                    src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=900&q=80"
                    alt="Business partnership meeting"
                    className="absolute inset-0 w-full h-full"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(22,23,27,0.3) 0%, transparent 55%)" }} />
                </div>
                <div className="absolute card px-5 py-3 flex items-center gap-3 shadow-lg" style={{ bottom: "-16px", right: "0" }}>
                  <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-surface)] text-[var(--color-primary)]"><IconUsers /></span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">5 partner types</p>
                    <p className="text-xs text-[var(--color-muted)]">Find your fit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNER MODELS */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-c" style={{ width: 200, height: 200, top: "15%", left: "45%", background: "radial-gradient(circle, rgba(133,130,242,0.1) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape" style={{ width: 50, height: 50, bottom: "10%", right: "5%" }} />
          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">Partnership Models</p>
              <h2 className="section-title">Partner Models</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNER_MODELS.map((model) => (
                <div key={model.num} className="card p-7 flex flex-col gap-5" style={{ position: "relative" }}>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ position: "absolute", top: "20px", right: "20px", background: model.tagBg, color: model.tagColor }}>{model.tag}</span>
                  <span className="step-num">{model.num}</span>
                  <div>
                    <h3 className="text-[17px] font-bold text-[var(--color-ink)] mb-2" style={{ paddingRight: "4rem" }}>{model.title}</h3>
                    <p className="text-[14.5px] text-[var(--color-muted)] leading-relaxed">{model.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section-y relative overflow-hidden">
          <div className="bubble anim-float-b" style={{ width: 180, height: 180, top: "20%", left: "38%", background: "radial-gradient(circle, rgba(133,130,242,0.12) 0%, transparent 70%)" }} />
          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-14">
              <p className="eyebrow mb-3">The Process</p>
              <h2 className="section-title">How It Works</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS.map((step) => (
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

        {/* OPPORTUNITY BAND */}
        <section className="relative py-14 md:py-20 lg:py-24 bg-[var(--color-bg)] overflow-visible">
          <div className="w-full relative shadow-sm pb-16 md:pb-20 lg:pb-24" style={{ background: "linear-gradient(145deg, #4E46D7 0%, #3B34AC 100%)" }}>
            <div className="bubble" style={{ width: 300, height: 300, top: "-40%", left: "4%", background: "radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 70%)" }} />
            <div className="bubble" style={{ width: 240, height: 240, bottom: "-30%", right: "38%", background: "radial-gradient(circle, rgba(185,183,255,0.12) 0%, transparent 70%)" }} />
            <div className="container-site relative z-10 py-10 md:py-14 lg:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col justify-center text-left py-2">
                  <p className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#B9B7FF] mb-3.5">The opportunity</p>
                  <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-white leading-[1.14] mb-4 tracking-tight">
                    A growing market.<br className="hidden sm:inline" /> A ready-made product.
                  </h2>
                  <p className="text-white/85 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                    Attendance tracking is a universal need. Attendance 360 gives you a product that sells itself, backed by a team that handles everything after the handshake.
                  </p>
                  <div className="flex flex-wrap gap-4 items-center">
                    <a href="#partner-form" className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[var(--color-primary)] font-bold text-[15px] shadow-lg shadow-black/15 hover:bg-[#F0EFFF] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                      Apply to Partner <IconArrow />
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/80 text-white font-semibold text-[15px] hover:bg-white/10 hover:border-white transition-all duration-200">
                      Talk to Us First
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-4 lg:mt-0">
                  <div className="relative w-full max-w-[460px] lg:max-w-[500px] -mt-4 sm:-mt-6 lg:-mt-32 lg:-mb-24 img-bubble-wrap">
                    {/* Large organic blob — amber */}
                    <div className="img-bubble-blob anim-blob-morph" style={{ width: 450, height: 450, top: "-22%", right: "-26%", background: "linear-gradient(135deg, rgba(255,217,61,0.3) 0%, rgba(255,232,141,0.1) 55%, transparent 78%)", animationDelay: "0.5s" }} />
                    {/* Medium organic blob — teal */}
                    <div className="img-bubble-blob anim-blob-morph-alt" style={{ width: 320, height: 320, bottom: "-4%", left: "-24%", background: "linear-gradient(225deg, rgba(78,205,196,0.25) 0%, rgba(126,221,214,0.08) 55%, transparent 78%)", animationDelay: "2.5s" }} />
                    {/* Glass bubble */}
                    <div className="img-bubble-glass anim-bubble-drift" style={{ width: 80, height: 80, top: "1%", left: "5%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }} />
                    {/* Orbit ring */}
                    <div className="img-bubble-ring anim-ring-spin" style={{ width: 530, height: 530, top: "-28%", right: "-30%", borderColor: "rgba(255,217,61,0.15)", animationDirection: "reverse" }} />
                    {/* Colored dots */}
                    <div className="img-bubble-dot anim-dot-pulse" style={{ width: 14, height: 14, top: "2%", left: "4%", background: "linear-gradient(135deg, #FF6B6B, #FFB4B4)", boxShadow: "0 0 10px rgba(255,107,107,0.35)", animationDelay: "0.6s" }} />
                    <div className="img-bubble-dot anim-dot-pulse" style={{ width: 12, height: 12, bottom: "10%", right: "3%", background: "linear-gradient(135deg, #FFD93D, #FFE88D)", boxShadow: "0 0 10px rgba(255,217,61,0.4)", animationDelay: "1.4s" }} />

                    <div className="relative w-full h-[440px] sm:h-[520px] lg:h-[580px] rounded-3xl rounded-tr-[110px] lg:rounded-tr-[140px] overflow-hidden shadow-2xl ring-4 ring-white/15 bg-white">
                      <ImageTransition
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1000&q=80"
                        alt="Business partnership handshake"
                        className="absolute inset-0 w-full h-full"
                        objectPosition="top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNER APPLICATION FORM */}
        <section id="partner-form" className="pb-20 md:pb-28 relative overflow-hidden">
          <div className="bubble anim-float-c" style={{ width: 200, height: 200, bottom: "5%", left: "45%", background: "radial-gradient(circle, rgba(133,130,242,0.1) 0%, transparent 70%)" }} />
          <div className="container-site relative z-10 pt-16 md:pt-20">
            <div className="max-w-2xl mb-12">
              <p className="eyebrow mb-3">Apply Now</p>
              <h2 className="section-title mb-4">Partner Application</h2>
              <p className="section-lead">Fill in the form and our partnership team will be in touch within 24 hours.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
              <div className="lg:col-span-3">
                <div className="card p-6 md:p-9">
                  {status === "success" ? (
                    <div className="flex flex-col items-center text-center py-12 anim-fade-up">
                      <span className="w-16 h-16 rounded-full flex items-center justify-center text-white mb-5" style={{ background: "linear-gradient(135deg, #4E46D7 0%, #403CB5 100%)", boxShadow: "0 8px 24px rgba(78,70,215,0.35)" }}>
                        <IconCheck />
                      </span>
                      <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">Application submitted!</h3>
                      <p className="text-[15px] text-[var(--color-muted)] max-w-sm mb-7">
                        Thanks, {form.name.split(" ")[0] || "there"}! Our partnership team will reach out within 24 hours to discuss next steps.
                      </p>
                      <button type="button" className="btn-secondary" onClick={() => { setForm({ name: "", company: "", website: "", email: "", phone: "", city: "", businessType: BUSINESS_TYPES[0], markets: "", partnerModel: PARTNER_MODEL_OPTIONS[0], clientBase: "" }); setStatus("idle"); }}>
                        Submit another application
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="p-name" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Full Name *</label>
                          <input id="p-name" type="text" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Jane Smith" className={ic} style={{ borderColor: errors.name ? "#e14b4b" : "var(--color-border)" }} />
                          {errors.name && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="p-company" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Company Name *</label>
                          <input id="p-company" type="text" value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Acme Systems Ltd." className={ic} style={{ borderColor: errors.company ? "#e14b4b" : "var(--color-border)" }} />
                          {errors.company && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.company}</p>}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="p-email" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Email Address *</label>
                          <input id="p-email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="jane@acmesystems.com" className={ic} style={{ borderColor: errors.email ? "#e14b4b" : "var(--color-border)" }} />
                          {errors.email && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.email}</p>}
                        </div>
                        <div>
                          <label htmlFor="p-phone" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Phone Number *</label>
                          <input id="p-phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" className={ic} style={{ borderColor: errors.phone ? "#e14b4b" : "var(--color-border)" }} />
                          {errors.phone && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.phone}</p>}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="p-website" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Website (if any)</label>
                          <input id="p-website" type="url" value={form.website} onChange={(e) => update("website", e.target.value)} placeholder="https://acmesystems.com" className={ic} style={{ borderColor: "var(--color-border)" }} />
                        </div>
                        <div>
                          <label htmlFor="p-city" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">City / Region</label>
                          <input id="p-city" type="text" value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Mumbai, India" className={ic} style={{ borderColor: "var(--color-border)" }} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="p-businessType" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Type of Business</label>
                          <select id="p-businessType" value={form.businessType} onChange={(e) => update("businessType", e.target.value)} className={ic} style={{ borderColor: "var(--color-border)" }}>
                            {BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="p-partnerModel" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Preferred Partner Model</label>
                          <select id="p-partnerModel" value={form.partnerModel} onChange={(e) => update("partnerModel", e.target.value)} className={ic} style={{ borderColor: "var(--color-border)" }}>
                            {PARTNER_MODEL_OPTIONS.map((m) => <option key={m} value={m}>{m}</option>)}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="p-markets" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Which markets do you currently serve?</label>
                        <textarea id="p-markets" rows={3} value={form.markets} onChange={(e) => update("markets", e.target.value)} placeholder="e.g. Schools in Gujarat, corporate offices in Bangalore..." className={`${ic} resize-none`} style={{ borderColor: "var(--color-border)" }} />
                      </div>
                      <div>
                        <label htmlFor="p-clientBase" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">Tell us about your client base</label>
                        <textarea id="p-clientBase" rows={3} value={form.clientBase} onChange={(e) => update("clientBase", e.target.value)} placeholder="e.g. We work with 50+ schools across Maharashtra and have an active sales team of 10..." className={`${ic} resize-none`} style={{ borderColor: "var(--color-border)" }} />
                      </div>
                      <div className="mt-2 flex flex-col gap-3">
                        <button id="partner-apply-btn" type="submit" disabled={status === "submitting"} className="btn-primary self-start disabled:opacity-70 disabled:cursor-wait">
                          {status === "submitting" ? "Submitting..." : "Apply to Partner"}
                          {status !== "submitting" && <IconArrow />}
                        </button>
                        <p className="text-xs text-[var(--color-muted)]">
                          We will review your application and get back within 24 hours. See our <Link href="/privacy" className="underline hover:text-[var(--color-primary)]">Privacy Policy</Link>.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="card p-5 mb-2">
                  <p className="text-[16px] font-bold text-[var(--color-ink)] mb-1">What happens next?</p>
                  <p className="text-[14px] text-[var(--color-muted)] leading-relaxed">After submitting, our partnerships team reviews your application and contacts you within 24 hours to discuss fit and next steps.</p>
                </div>
                {[
                  { icon: <IconBriefcase />, title: "24-hour response", desc: "Our team will reach out to schedule a call" },
                  { icon: <IconShield />, title: "No upfront cost", desc: "Joining the partner program is completely free" },
                  { icon: <IconDollar />, title: "Transparent earnings", desc: "Clear commission and margin structure from day one" },
                ].map((c, i) => (
                  <div key={i} className="card p-5 flex items-start gap-4">
                    <span className="icon-circle">{c.icon}</span>
                    <div>
                      <p className="text-[15px] font-bold text-[var(--color-ink)] mb-0.5">{c.title}</p>
                      <p className="text-[14px] text-[var(--color-muted)] leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="card p-6 mt-2" style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)", border: "none" }}>
                  <p className="text-white/70 text-sm font-semibold mb-4">Backed by Krazio Cloud</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ value: "10+", label: "Years in tech" }, { value: "60+", label: "Engineers" }, { value: "15+", label: "Countries" }, { value: "ISO", label: "Certified" }].map((s) => (
                      <div key={s.label} className="text-center">
                        <p className="text-2xl font-bold text-white tracking-tight">{s.value}</p>
                        <p className="text-xs text-white/60 mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
