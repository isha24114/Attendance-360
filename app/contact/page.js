"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* ---- Icons ---- */
function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v16H4z" opacity="0" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function IconPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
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
function IconChevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

const CONTACT_CARDS = [
  {
    icon: <IconMail />,
    title: "Email us",
    lines: ["hello@krazio.com"],
    href: "mailto:hello@krazio.com",
  },
  {
    icon: <IconPhone />,
    title: "Call us",
    lines: ["+91 00000 00000"],
    href: "tel:+910000000000",
  },
  {
    icon: <IconPin />,
    title: "Visit us",
    lines: ["Krazio Cloud Pvt. Ltd.", "Ahmedabad, Gujarat, India"],
  },
  {
    icon: <IconClock />,
    title: "Business hours",
    lines: ["Monday – Saturday", "10:00 AM – 7:00 PM IST"],
  },
];

const REASONS = ["Book a demo", "Get a quote", "Become a partner", "Support", "Something else"];

const FAQS = [
  {
    q: "How quickly do you respond?",
    a: "We reply to every enquiry within 24 business hours — most same-day if you reach out during business hours.",
  },
  {
    q: "Do I need new cameras to get started?",
    a: "No. Attendance 360 is built to work with the CCTV network you already have. We'll assess your existing setup during the demo.",
  },
  {
    q: "Can I request a demo instead of filling this form?",
    a: "Yes — head to the Book a Demo page, or just mention it in the message below and select \"Book a demo\" as your reason for contacting us.",
  },
  {
    q: "Do you support multi-location deployments?",
    a: "Yes. Attendance 360 supports multiple campuses, branches, or facilities managed from a single admin panel.",
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-[15px] font-semibold text-[var(--color-ink)]">{item.q}</span>
        <span
          className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-surface)] text-[var(--color-primary)] transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <IconChevron />
        </span>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[14.5px] text-[var(--color-muted)] leading-relaxed">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", reason: REASONS[0], message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [openFaq, setOpenFaq] = useState(0);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "That doesn't look like a valid email.";
    if (!form.message.trim()) next.message = "Tell us a little about what you need.";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    // Simulated send — wire this up to your backend / email service.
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
              <p className="eyebrow mb-4">Contact Us</p>
              <h1 className="display-hero mb-5">Let&apos;s talk attendance.</h1>
              <p className="section-lead">
                Questions about Attendance 360? Want a live demo or a custom quote? Send us a message — our team replies within 24 hours.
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
                      <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">Message sent!</h3>
                      <p className="text-[15px] text-[var(--color-muted)] max-w-sm mb-7">
                        Thanks, {form.name.split(" ")[0] || "there"} — we&apos;ve got your message and will get back to you within 24 hours.
                      </p>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setForm({ name: "", email: "", company: "", reason: REASONS[0], message: "" });
                          setStatus("idle");
                        }}
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Full name
                          </label>
                          <input
                            id="name"
                            type="text"
                            value={form.name}
                            onChange={(e) => update("name", e.target.value)}
                            placeholder="Jane Doe"
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.name ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.name && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => update("email", e.target.value)}
                            placeholder="jane@company.com"
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: errors.email ? "#e14b4b" : "var(--color-border)" }}
                          />
                          {errors.email && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="company" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Company / institution <span className="text-[var(--color-muted)] font-normal">(optional)</span>
                          </label>
                          <input
                            id="company"
                            type="text"
                            value={form.company}
                            onChange={(e) => update("company", e.target.value)}
                            placeholder="Your organisation"
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          />
                        </div>
                        <div>
                          <label htmlFor="reason" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                            Reason for contacting
                          </label>
                          <select
                            id="reason"
                            value={form.reason}
                            onChange={(e) => update("reason", e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)]"
                            style={{ borderColor: "var(--color-border)" }}
                          >
                            {REASONS.map((r) => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-ink)] mb-2">
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => update("message", e.target.value)}
                          placeholder="Tell us a bit about your setup and what you're looking for..."
                          className="w-full rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--color-primary-soft)] bg-[var(--color-bg)] resize-none"
                          style={{ borderColor: errors.message ? "#e14b4b" : "var(--color-border)" }}
                        />
                        {errors.message && <p className="mt-1.5 text-xs text-[#e14b4b]">{errors.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="btn-primary self-start disabled:opacity-70 disabled:cursor-wait"
                      >
                        {status === "submitting" ? "Sending..." : "Send message"}
                        {status !== "submitting" && <IconArrow />}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* ---- Info cards ---- */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                {CONTACT_CARDS.map((c) => {
                  const Wrapper = c.href ? "a" : "div";
                  return (
                    <Wrapper
                      key={c.title}
                      {...(c.href ? { href: c.href } : {})}
                      className="card p-5 flex items-start gap-4"
                    >
                      <span className="icon-circle">{c.icon}</span>
                      <div>
                        <p className="text-[15px] font-bold text-[var(--color-ink)] mb-0.5">{c.title}</p>
                        {c.lines.map((l) => (
                          <p key={l} className="text-[14px] text-[var(--color-muted)] leading-relaxed">{l}</p>
                        ))}
                      </div>
                    </Wrapper>
                  );
                })}

                <div
                  className="rounded-[20px] p-6 text-white relative overflow-hidden"
                  style={{ background: "linear-gradient(145deg, #4E46D7 0%, #403CB5 100%)" }}
                >
                  <div className="shape-deco shape-star anim-shape" style={{ width: 56, height: 56, top: "-10%", right: "-6%", backgroundColor: "#B9B7FF", opacity: 0.25 }} />
                  <p className="font-bold mb-1.5 relative z-10">Prefer a live walkthrough?</p>
                  <p className="text-sm text-white/70 mb-5 relative z-10">
                    Skip the form — book a free demo and see it running on a setup similar to yours.
                  </p>
                  <Link
                    href="/book-a-demo"
                    className="btn-primary !bg-white !text-[var(--color-primary)] hover:!bg-[#F0EFFF] !shadow-none text-sm !py-2.5 !px-5 relative z-10"
                  >
                    Book a Free Demo <IconArrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="section-y bg-white relative overflow-hidden">
          <div className="bubble anim-float-a" style={{ width: 200, height: 200, top: "0%", right: "-4%", background: "radial-gradient(circle, rgba(133,130,242,0.14) 0%, transparent 70%)" }} />
          <div className="container-site relative z-10">
            <div className="max-w-2xl mb-12">
              <p className="eyebrow mb-3">FAQ</p>
              <h2 className="section-title">Quick answers before you write in.</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 max-w-3xl">
              {FAQS.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
