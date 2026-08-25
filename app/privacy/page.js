import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="section-y">
        <div className="container-site max-w-3xl">
          <h1 className="section-title mb-2">Privacy Policy</h1>
          <p className="text-sm text-[var(--color-muted)] mb-8">Effective Date: [Insert Date]</p>
          <p className="text-[var(--color-muted)] leading-relaxed">
            Full Privacy Policy content from the content document will be placed here. Please have a lawyer review before publishing, especially the DPDP Act consent and biometric data clauses.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
