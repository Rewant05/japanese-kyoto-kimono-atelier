"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const collections = [
  {
    id: "harugasumi",
    nameJa: "春霞",
    nameEn: "Harugasumi",
    season: "春 — Spring",
    description:
      "春の朝霧が山々を包む情景を、淡い藤色と銀鼠のぼかし染めで表現。正絹の地に手描き友禅で桜の花弁を散らした訪問着。",
    colors: ["#C8B8D4", "#9B8FAD", "#E8DFD0", "#D4A0A0"],
    technique: "手描き友禅・ぼかし染め",
    image: "/images/collection-harugasumi.png",
  },
  {
    id: "tsukishiro",
    nameJa: "月白",
    nameEn: "Tsukishiro",
    season: "秋 — Autumn",
    description:
      "秋の月光を浴びた白絹の輝きを写した色無地。月白色の正絹に、金銀の刺繍で満月と薄を施した格調高い一着。",
    colors: ["#E8E4D8", "#C9A96E", "#8B8B8B", "#1B2A4A"],
    technique: "金銀刺繍・引き染め",
    image: "/images/collection-tsukishiro.png",
  },
  {
    id: "momiji-tsuzuri",
    nameJa: "紅葉綴",
    nameEn: "Momiji Tsuzuri",
    season: "秋 — Autumn",
    description:
      "京都東山の紅葉を綴織で再現した袋帯。深い茜色から朱金へと移ろう色彩が、秋の装いに華やぎを添えます。",
    colors: ["#8B3A3A", "#C0693C", "#D4A347", "#4A2828"],
    technique: "綴織・茜染め",
    image: "/images/collection-momiji.png",
  },
  {
    id: "yozakura",
    nameJa: "夜桜",
    nameEn: "Yozakura",
    season: "春 — Spring",
    description:
      "夜に映える桜の妖艶さを、濃紺の地色に淡い桜鼠の型染めで表現。月明かりに浮かぶ花の影を絞り染めで重ねた振袖。",
    colors: ["#1B2A4A", "#D4A0A0", "#2D4066", "#C9A96E"],
    technique: "型染め・絞り染め",
    image: "/images/collection-yozakura.png",
  },
];

export default function SeasonalCollections() {
  const ref = useScrollReveal(0.1);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-washi)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Seasonal Collections
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            季の作品
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-charcoal-light)] max-w-lg mx-auto leading-relaxed">
            四季の移ろいを絹に写す——花衣庵の着物は、
            日本の自然美を一着に凝縮した芸術品です。
          </p>
        </div>

        {/* Collection grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {collections.map((col, i) => (
            <div
              key={col.id}
              className="collection-card bg-[var(--color-ivory)] scroll-reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Image header */}
              <div className="h-48 sm:h-56 relative overflow-hidden group">
                <Image
                  src={col.image}
                  alt={col.nameJa}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
                {/* Season badge */}
                <div className="absolute top-3 left-3 bg-[var(--color-ivory)]/90 backdrop-blur-sm px-3 py-1 text-[9px] tracking-[0.15em] text-[var(--color-charcoal-light)]">
                  {col.season}
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-baseline gap-2 mb-2">
                  <h3 className="font-[var(--font-serif-jp)] text-xl text-[var(--color-indigo)]">
                    {col.nameJa}
                  </h3>
                  <span className="text-[10px] text-[var(--color-gold)] tracking-wider">
                    {col.nameEn}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed mb-3">
                  {col.description}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-[var(--color-kitsune)]">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  {col.technique}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
