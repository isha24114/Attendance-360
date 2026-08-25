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
      <Footer />
    </>
  );
}
