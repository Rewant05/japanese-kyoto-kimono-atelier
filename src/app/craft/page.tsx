import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CraftTimeline from "@/components/CraftTimeline";
import FabricSwatches from "@/components/FabricSwatches";

export const metadata: Metadata = {
  title: "匠の技 — Craftsmanship | 花衣庵",
  description: "花衣庵の着物づくり。意匠から仕立てまで五つの工程と、厳選された素材をご紹介します。",
};

export default function CraftPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Craftsmanship
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              匠の技
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              一着の着物が生まれるまでに、数百の工程と数千時間の手仕事が費やされます。
              花衣庵が大切にする「匠の技」の世界をご案内します。
            </p>
          </div>
        </section>

        {/* Techniques detail */}
        <section className="py-20 bg-[var(--color-ivory)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider mb-4">
                伝統技法
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  titleJa: "手描き友禅",
                  titleEn: "Tegaki Yūzen",
                  desc: "糸目糊で輪郭を描き、筆で一色ずつ差していく京友禅の技法。花鳥風月の繊細な文様を自在に表現できます。糊置き・引き染め・蒸し・水元の各工程を経て、鮮やかな色彩が定着します。",
                },
                {
                  titleJa: "絞り染め",
                  titleEn: "Shibori",
                  desc: "布を括り、縫い、巻き、挟むことで防染し、独特の凹凸と柄を生み出す技法。疋田絞り・帽子絞り・三浦絞りなど、数十種の技法を駆使して多彩な表現を可能にします。",
                },
                {
                  titleJa: "引き染め",
                  titleEn: "Hiki-zome",
                  desc: "反物を張り板に張り、刷毛で均一に染料を引いていく技法。色無地や地色の染めに用いられ、ムラなく美しい発色を実現します。",
                },
                {
                  titleJa: "金彩・刺繍",
                  titleEn: "Kinsai & Shishū",
                  desc: "金箔・銀箔を貼る金彩と、絹糸で立体的に模様を縫い上げる刺繍。両者を組み合わせることで、格調高く華やかな装飾が生まれます。",
                },
              ].map((tech) => (
                <div key={tech.titleEn} className="service-card bg-[var(--color-washi)] p-6">
                  <h3 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-1">
                    {tech.titleJa}
                  </h3>
                  <span className="text-[9px] text-[var(--color-gold)] tracking-[0.15em] uppercase block mb-3">
                    {tech.titleEn}
                  </span>
                  <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CraftTimeline />
        <FabricSwatches />
      </main>
      <Footer />
    </>
  );
}
