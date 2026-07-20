import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroFabricAnimation from "@/components/HeroFabricAnimation";
import SeasonalCollections from "@/components/SeasonalCollections";
import KimonoShowcase from "@/components/KimonoShowcase";
import CraftTimeline from "@/components/CraftTimeline";
import FabricSwatches from "@/components/FabricSwatches";
import AtelierServices from "@/components/AtelierServices";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroFabricAnimation />
        <SeasonalCollections />
        <KimonoShowcase />
        <CraftTimeline />
        <FabricSwatches />
        <AtelierServices />

        {/* CTA section */}
        <section className="py-20 sm:py-28 bg-[var(--color-ivory)] text-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Begin Your Journey
            </span>
            <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl text-[var(--color-indigo)] tracking-wider mb-4">
              あなただけの一着を
            </h2>
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-6" />
            <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed mb-8">
              花衣庵では、お客さまとの対話を大切に、
              世界にひとつだけの着物をお仕立てしております。
              まずはお気軽にご相談ください。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/fittings" className="btn-primary">
                採寸を予約する
              </a>
              <a href="/contact" className="btn-secondary">
                お問合せ
              </a>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
