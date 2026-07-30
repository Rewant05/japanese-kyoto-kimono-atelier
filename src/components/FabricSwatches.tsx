"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const swatches = [
  {
    nameJa: "正絹 縮緬",
    nameEn: "Chirimen Silk",
    color: "#F5EDE0",
    borderColor: "#D6CFC2",
    description: "細かなシボが特徴の正絹。柔らかな光沢と上品な落ち感を持ちます。",
    image: "/images/collection-harugasumi.png",
  },
  {
    nameJa: "紬 大島",
    nameEn: "Ōshima Tsumugi",
    color: "#2C2C2C",
    borderColor: "#4A4A4A",
    description: "泥染めによる深い黒褐色。軽くて丈夫、独特の艶やかさ。",
    textLight: true,
    image: "/images/hero-kimono.png",
  },
  {
    nameJa: "紗 絽",
    nameEn: "Sha & Ro",
    color: "#E8E4D8",
    borderColor: "#C9A96E",
    description: "夏の薄物。透け感のある織りが涼やかな印象を生みます。",
    image: "/images/collection-tsukishiro.png",
  },
  {
    nameJa: "金襴 錦",
    nameEn: "Kinran Nishiki",
    color: "#C9A96E",
    borderColor: "#BFA15E",
    description: "金糸を織り込んだ豪華な生地。帯地や礼装に用いられます。",
    image: "/images/collection-momiji.png",
  },
  {
    nameJa: "絞り 鹿の子",
    nameEn: "Shibori Kanoko",
    color: "#D4A0A0",
    borderColor: "#C8919B",
    description: "一粒ずつ手で絞る疋田絞り。立体的な凹凸が美しい陰影を生みます。",
    image: "/images/collection-yozakura.png",
  },
  {
    nameJa: "藍染 木綿",
    nameEn: "Aizome Cotton",
    color: "#1B2A4A",
    borderColor: "#2D4066",
    description: "天然藍で染め上げた木綿。洗うほどに深まる藍の色合い。",
    textLight: true,
    image: "/images/showcase-iromuji.png",
  },
];

export default function FabricSwatches() {
  const ref = useScrollReveal(0.1);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-ivory)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Textiles
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            素材と布
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-charcoal-light)] max-w-lg mx-auto leading-relaxed">
            花衣庵が厳選する正絹・紬・染め織物。手に触れ、光に透かし、最良の一反をお選びください。
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {swatches.map((swatch, i) => (
            <div
              key={swatch.nameEn}
              className="swatch-card scroll-reveal text-center"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div
                className="w-full aspect-square rounded-sm mb-3 relative overflow-hidden group"
                style={{
                  backgroundColor: swatch.color,
                  border: `1px solid ${swatch.borderColor}`,
                }}
              >
                <Image
                  src={swatch.image}
                  alt={swatch.nameJa}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover opacity-80 mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                />
                {/* Subtle fabric texture overlay */}
                <div
                  className="absolute inset-0 opacity-[0.1]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)",
                  }}
                />
              </div>
              <h3 className="font-[var(--font-serif-jp)] text-sm text-[var(--color-indigo)] mb-0.5">
                {swatch.nameJa}
              </h3>
              <span className="text-[9px] text-[var(--color-gold)] tracking-wider uppercase">
                {swatch.nameEn}
              </span>
              <p className="text-[10px] text-[var(--color-charcoal-light)] leading-relaxed mt-2 hidden sm:block">
                {swatch.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
