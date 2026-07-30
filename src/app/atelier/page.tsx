import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AtelierServices from "@/components/AtelierServices";

export const metadata: Metadata = {
  title: "工房 — Atelier | 花衣庵",
  description: "花衣庵の京都工房。手染め・手織り・手縫いの一貫制作工房をご案内します。",
};

export default function AtelierPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Atelier
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              工房のご案内
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              京の町家を改装した花衣庵の工房。
              光と風が通う静かな空間で、職人たちが日々着物づくりに向き合っています。
            </p>
          </div>
        </section>

        {/* Workshop spaces */}
        <section className="py-20 bg-[var(--color-ivory)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider mb-4">
                工房の空間
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "染色室",
                  en: "Dyeing Studio",
                  desc: "天然染料と化学染料を使い分ける染色の場。友禅染め・ぼかし染め・絞り染めの作業が行われます。",
                  image: "/images/workshop-dyeing.png",
                },
                {
                  name: "織場",
                  en: "Weaving Room",
                  desc: "西陣の手機を備えた織場。綴織・紋織など、一目ずつ丹念に織り上げる空間です。",
                  image: "/images/workshop-weaving.png",
                },
                {
                  name: "仕立場",
                  en: "Tailoring Atelier",
                  desc: "自然光が差し込む和室で、熟練の和裁師が一針ずつ手縫いで仕立てます。",
                  image: "/images/workshop-tailoring.png",
                },
              ].map((space) => (
                <div key={space.en} className="service-card bg-[var(--color-washi)] overflow-hidden group">
                  <div className="h-48 relative overflow-hidden">
                    <Image
                      src={space.image}
                      alt={space.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-sm text-[var(--color-indigo)] font-[var(--font-serif-jp)]">
                      {space.name.charAt(0)}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-1">
                      {space.name}
                    </h3>
                    <span className="text-[9px] text-[var(--color-gold)] tracking-[0.15em] uppercase block mb-3">
                      {space.en}
                    </span>
                    <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                      {space.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visit info */}
        <section className="py-16 bg-[var(--color-washi)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-[var(--font-serif-jp)] text-2xl text-[var(--color-indigo)] mb-4">
              工房見学のご案内
            </h2>
            <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed mb-6">
              花衣庵の工房見学は完全予約制です。
              職人の手仕事を間近でご覧いただき、
              素材に触れ、着物づくりの世界をご体験いただけます。
              所要時間は約90分。お茶をお出ししながら、ゆったりとご案内いたします。
            </p>
            <a href="/fittings" className="btn-primary">
              見学を予約する
            </a>
          </div>
        </section>

        <AtelierServices />
      </main>
      <Footer />
    </>
  );
}
