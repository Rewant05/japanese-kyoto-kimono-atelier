import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeasonalCollections from "@/components/SeasonalCollections";
import KimonoShowcase from "@/components/KimonoShowcase";
import FabricSwatches from "@/components/FabricSwatches";

export const metadata: Metadata = {
  title: "作品集 — Collections | 花衣庵",
  description: "花衣庵の着物コレクション。四季の美を映す誂え着物と帯の作品集です。",
};

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Collections
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              作品集
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              四季の移ろいを絹に写し、お客さまの物語を一着に込めて。
              花衣庵が手がけた着物と帯の作品をご覧ください。
            </p>
          </div>
        </section>

        <SeasonalCollections />
        <KimonoShowcase />
        <FabricSwatches />

        {/* CTA */}
        <section className="py-16 bg-[var(--color-washi)] text-center">
          <div className="max-w-xl mx-auto px-4">
            <p className="text-sm text-[var(--color-charcoal-light)] mb-6">
              作品のご相談やオーダーメイドのご依頼は、お気軽にお問い合わせください。
            </p>
            <a href="/fittings" className="btn-primary">
              採寸を予約する
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
