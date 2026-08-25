<<<<<<< HEAD
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShapeImagePanel from "@/components/ShapeImagePanel";

export default function BookDemoPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section-y">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="anim-fade-up">
                <p className="eyebrow mb-3">Book a Demo</p>
                <h1 className="display-hero mb-5">Book Your Free Demo</h1>
                <p className="section-lead mb-8">
                  See Attendance 360 live — on a setup close to yours. No commitment, no cost.
                </p>
                <p className="text-[var(--color-muted)] mb-6">
                  Form coming soon. For now, reach out via the Contact page.
                </p>
                <Link href="/contact" className="btn-primary">
                  Go to Contact
                </Link>
              </div>
              <ShapeImagePanel
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80"
                alt="Team discussing an Attendance 360 demo"
                priority
              />
            </div>
          </div>
        </section>
        <section className="bg-[var(--color-surface)] py-10">
          <div className="container-site">
            <p className="text-center text-sm text-[var(--color-muted)]">
              See how your existing cameras can become a live attendance system.
            </p>
          </div>
        </section>
      </main>
=======
"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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

function IconClipboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  );
}

function IconPhoneCall() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconMonitor() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

const ORG_TYPES = [
  "School/College",
  "Corporate Office",
  "Factory/Warehouse",
  "Gated Campus/Institution",
  "Other"
];

const EXPECTATIONS = [
  {
    icon: <IconClipboard />,
    title: "Fill the form",
    desc: "Tell us about your setup"
  },
  {
    icon: <IconPhoneCall />,
    title: "We call within 24 hours",
    desc: "To understand your requirement"
  },
  {
    icon: <IconMonitor />,
    title: "Live demo",
    desc: "On your existing camera type or a similar sample setup"
  }
];

export default function BookDemoPage() {
  const [form, setForm] = useState({
    name: "",
    org: "",
    role: "",
    email: "",
    phone: "",
    city: "",
    orgType: ORG_TYPES[0],
    locations: "",
    cameras: "",
    erp: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.org.trim()) next.org = "Please enter your organization name.";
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
    setTimeout(() => {
      setStatus("success");
    }, 900);
  }

  return (
    <>
      <Header />

      <main>
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden">
          <div className="bubble anim-float-a anim-pulse" style={{ width: 280, height: 280, top: "-10%", right: "-4%", background: "radial-gradient(circle, rgba(185,183,255,0.5) 0%, rgba(185,183,255,0) 68%)" }} />
          <div className="bubble anim-float-b" style={{ width: 160, height: 160, top: "40%", left: "-4%", background: "radial-gradient(circle, rgba(133,130,242,0.22) 0%, transparent 70%)" }} />
          <div className="shape-deco shape-star anim-shape" style={{ width: 54, height: 54, top: "18%", left: "8%" }} />
          <div className="shape-deco shape-diamond anim-shape-alt" style={{ width: 42, height: 42, bottom: "14%", right: "10%" }} />

          <div className="container-site relative z-10">
            <div className="max-w-2xl py-16 lg:py-20 anim-fade-up">
              <h1 className="display-hero mb-5">Book Your Free Demo</h1>
              <p className="section-lead">
                See Attendance 360 live — on a setup close to yours. No commitment, no cost.
              </p>
            </div>
          </div>
        </section>

        {/* ===================== FORM + INFO ===================== */}
        <section className="pb-20 md:pb-28 relative overflow-hidden">
          <div className="bubble anim-float-c" style={{ width: 200, height: 200, bottom: "5%", left: "45%", background: "radial-gradient(circle, rgba(133,130,242,0.1) 0%, transparent 70%)" }} />

          <div className="container-site relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
              {/* ---- Form ---- */}
              <div className="lg:col-span-3">
                <div className="card p-6 md:p-9 relative overflow-hidden">
                  {status === "success" ? (
                    <div className="flex flex-col items-center text-center py-10 anim-fade-up">
                      <span
                        className="w-16 h-16 rounded-full flex items-center justify-center text-white mb-5"
                        style={{ background: "linear-gradient(135deg, #4E46D7 0%, #403CB5 100%)", boxShadow: "0 8px 24px rgba(78,70,215,0.35)" }}
                      >
                        <IconCheck />
                      </span>
                      <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">Request sent!</h3>
                      <p className="text-[15px] text-[var(--color-muted)] max-w-sm mb-7">
                        Thanks for your interest, {form.name.split(" ")[0] || "there"}! We'll call you within 24 hours to schedule your demo.
                      </p>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setForm({ name: "", org: "", role: "", email: "", phone: "", city: "", orgType: ORG_TYPES[0], locations: "", cameras: "", erp: "", message: "" });
                          setStatus("idle");
                        }}
                      >
                        Book another demo
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Full Name *
                          </label>
                          <input
                            id="name"
                            type="text"
                            value={form.name}
                            onChange={(e) => update("name", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.name ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.name && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="org" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Organization / Institution Name *
                          </label>
                          <input
                            id="org"
                            type="text"
                            value={form.org}
                            onChange={(e) => update("org", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.org ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.org && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.org}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="role" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Role / Designation
                          </label>
                          <input
                            id="role"
                            type="text"
                            value={form.role}
                            onChange={(e) => update("role", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Email Address *
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => update("email", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.email ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.email && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Phone Number *
                          </label>
                          <input
                            id="phone"
                            type="text"
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.phone ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.phone && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.phone}</p>}
                        </div>
                        <div>
                          <label htmlFor="city" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            City
                          </label>
                          <input
                            id="city"
                            type="text"
                            value={form.city}
                            onChange={(e) => update("city", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="orgType" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                          Organization Type
                        </label>
                        <select
                          id="orgType"
                          value={form.orgType}
                          onChange={(e) => update("orgType", e.target.value)}
                          className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                          style={{ borderColor: "var(--color-border)" }}
                        >
                          {ORG_TYPES.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="locations" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Number of Locations / Branches
                          </label>
                          <input
                            id="locations"
                            type="text"
                            value={form.locations}
                            onChange={(e) => update("locations", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          />
                        </div>
                        <div>
                          <label htmlFor="cameras" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Approx. Cameras Installed
                          </label>
                          <input
                            id="cameras"
                            type="text"
                            value={form.cameras}
                            onChange={(e) => update("cameras", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="erp" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                          Current ERP/CRM in Use (if any)
                        </label>
                        <input
                          id="erp"
                          type="text"
                          value={form.erp}
                          onChange={(e) => update("erp", e.target.value)}
                          className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                          style={{ borderColor: "var(--color-border)" }}
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                          Anything specific you'd like us to cover in the demo?
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => update("message", e.target.value)}
                          className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)] resize-none"
                          style={{ borderColor: "var(--color-border)" }}
                        />
                      </div>

                      <div className="mt-2 flex flex-col gap-3">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="btn-primary self-start disabled:opacity-70 disabled:cursor-wait"
                        >
                          {status === "submitting" ? "Sending..." : "Book My Demo"}
                          {status !== "submitting" && <IconArrow />}
                        </button>
                        <p className="text-xs text-[var(--color-muted)] flex items-center gap-1">
                          We'll never share your information. See our <Link href="/privacy" className="underline hover:text-[var(--color-primary)]">Privacy Policy</Link>.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* ---- Info cards ---- */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="card p-5 mb-2">
                  <p className="text-[16px] font-bold text-[var(--color-ink)] mb-1">What to Expect</p>
                  <p className="text-[14px] text-[var(--color-muted)] leading-relaxed">
                    Get a personalized walkthrough of Attendance 360 in 3 simple steps.
                  </p>
                </div>
                
                {EXPECTATIONS.map((c, i) => (
                  <div key={i} className="card p-5 flex items-start gap-4">
                    <span className="icon-circle">{c.icon}</span>
                    <div>
                      <p className="text-[15px] font-bold text-[var(--color-ink)] mb-0.5">{c.title}</p>
                      <p className="text-[14px] text-[var(--color-muted)] leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

>>>>>>> 145554259a0203473943eefda1a8dc92ac26e8a0
      <Footer />
    </>
  );
}
