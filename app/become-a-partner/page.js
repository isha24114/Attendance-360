import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PartnerPage() {
  return (
    <>
      <Header />
      <main className="section-y">
        <div className="container-site max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.12em] uppercase text-[var(--color-primary)] mb-3">
            Become a Partner
          </p>
          <h1 className="section-title mb-4">Partner With Attendance 360</h1>
          <p className="section-lead mb-8">
            Bring AI attendance tracking to your market. We handle the tech — you bring the relationships.
          </p>
          <p className="text-[var(--color-muted)] mb-6">
            Partner application form coming soon.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
