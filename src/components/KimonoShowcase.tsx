"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const showcaseItems = [
  {
    nameJa: "振袖「夜桜の宴」",
    nameEn: "Furisode — Yozakura no Utage",
    description:
      "深い藍の地色に満開の夜桜を手描き友禅で染め上げた振袖。金彩の月と銀糸の枝が、宴の華やかさを映します。",
    tags: ["振袖", "手描き友禅", "金彩"],
    gradient: "from-[#1B2A4A] via-[#2D4066] to-[#D4A0A0]",
    image: "/images/showcase-furisode.png",
  },
  {
    nameJa: "訪問着「春霞の道」",
    nameEn: "Hōmongi — Harugasumi no Michi",
    description:
      "春の山路を歩む情景を裾模様に配した訪問着。淡い藤鼠のぼかし染めに、霞と蝶を刺繍で添えました。",
    tags: ["訪問着", "ぼかし染め", "刺繍"],
    gradient: "from-[#C8B8D4] via-[#E8DFD0] to-[#F5EDE0]",
    image: "/images/showcase-homongi.png",
  },
  {
    nameJa: "色無地「月白」",
    nameEn: "Iromuji — Tsukishiro",
    description:
      "月の白さをそのまま写したような引き染めの色無地。地紋に流水と菊を織り込み、茶席にもふさわしい格調を。",
    tags: ["色無地", "引き染め", "地紋"],
    gradient: "from-[#E8E4D8] via-[#D6CFC2] to-[#C9A96E]",
    image: "/images/showcase-iromuji.png",
  },
];

export default function KimonoShowcase() {
  const ref = useScrollReveal(0.1);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-ivory)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Featured Works
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            代表作品
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-charcoal-light)] max-w-lg mx-auto leading-relaxed">
            熟練の職人が手がけた、花衣庵を代表する着物をご紹介いたします。
          </p>
        </div>

        <div className="space-y-8">
          {showcaseItems.map((item, i) => (
            <div
              key={i}
              className={`scroll-reveal group flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-6 md:gap-10 items-center`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Visual area */}
              <div className="w-full md:w-1/2">
                <div
                  className={`h-56 sm:h-72 md:h-80 rounded bg-gradient-to-br ${item.gradient} relative overflow-hidden group-hover:shadow-lg transition-shadow duration-500`}
                >
                  {/* Decorative fabric texture overlay */}
                  <div
                    className="absolute inset-0 opacity-10 z-10"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)",
                    }}
                  />
                  <Image
                    src={item.image}
                    alt={item.nameJa}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Floating name overlay */}
                  <div className="absolute bottom-4 right-4 text-right z-20">
                    <span className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-white/90 drop-shadow-md">
                      {item.nameJa.split("「")[1]?.replace("」", "")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Text area */}
              <div className="w-full md:w-1/2">
                <span className="text-[10px] text-[var(--color-gold)] tracking-[0.2em] uppercase block mb-2">
                  {item.nameEn}
                </span>
                <h3 className="font-[var(--font-serif-jp)] text-xl sm:text-2xl text-[var(--color-indigo)] mb-4">
                  {item.nameJa}
                </h3>
                <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-3 py-1 bg-[var(--color-washi)] text-[var(--color-kitsune)] tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
