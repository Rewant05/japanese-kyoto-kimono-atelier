import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "お問合せ — Contact | 花衣庵",
  description: "花衣庵へのお問い合わせ。アクセス・営業時間・ご予約方法をご案内します。",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Contact
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              お問合せ
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              着物のご相談、工房見学、お仕立てのご依頼など、
              お気軽にお問い合わせください。
            </p>
          </div>
        </section>

        <ContactSection />

        {/* Additional info */}
        <section className="py-16 bg-[var(--color-ivory)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-[var(--font-serif-jp)] text-xl text-[var(--color-indigo)] mb-4">
              お問い合わせの前に
            </h2>
            <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed max-w-xl mx-auto">
              ご来店は完全予約制となっております。お電話（075-000-0000）またはメール（info@hanagoromo-an.jp）にて、
              ご希望の日時をお知らせください。営業時間外のお問い合わせには、翌営業日にご返信いたします。
              なお、お急ぎの場合はお電話でのご連絡をおすすめいたします。
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
