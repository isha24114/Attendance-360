import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="section-y">
        <div className="container-site max-w-3xl prose">
          <h1 className="section-title mb-2">Terms & Conditions</h1>
          <p className="text-sm text-[var(--color-muted)] mb-8">Effective Date: [Insert Date]</p>
          <p className="text-[var(--color-muted)] leading-relaxed">
            Full Terms & Conditions content from the content document will be placed here. Please have a lawyer review before publishing.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
