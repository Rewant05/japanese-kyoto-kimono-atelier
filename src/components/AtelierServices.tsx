"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    titleJa: "誂え着物",
    titleEn: "Bespoke Kimono",
    description:
      "お客さまのお好み・体型・着用場面に合わせ、意匠から仕立てまですべてをオーダーメイドでお作りします。",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    image: "/images/workshop-tailoring.png",
  },
  {
    titleJa: "帯合わせ",
    titleEn: "Obi Coordination",
    description:
      "着物と帯の調和は和装の要。季節・格・色彩を考慮した帯のご提案と、小物までトータルコーディネートいたします。",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
      </svg>
    ),
    image: "/images/workshop-weaving.png",
  },
  {
    titleJa: "染め直し・仕立替え",
    titleEn: "Restoration & Redyeing",
    description:
      "お手持ちの着物の染め替え、洗い張り、寸法直しを承ります。大切な一着を次世代へ受け継ぐお手伝い。",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M21.038 4.355v4.992" />
      </svg>
    ),
    image: "/images/workshop-dyeing.png",
  },
  {
    titleJa: "着付けレッスン",
    titleEn: "Dressing Lessons",
    description:
      "美しい着姿のための着付けレッスン。初心者から上級者まで、マンツーマンで丁寧にお教えします。",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    image: "/images/atelier-workshop.png",
  },
];

export default function AtelierServices() {
  const ref = useScrollReveal(0.1);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-washi)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Atelier Services
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            工房のご案内
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-charcoal-light)] max-w-lg mx-auto leading-relaxed">
            花衣庵では、誂え着物の制作のほか、帯合わせ・染め直し・着付け指導など幅広いサービスをご用意しております。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.titleEn}
              className="service-card bg-[var(--color-ivory)] scroll-reveal overflow-hidden flex flex-col group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="h-48 relative overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.titleJa}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 left-4 text-[var(--color-gold)] bg-white/90 p-2 backdrop-blur-sm shadow-sm rounded-full">
                  {service.icon}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-1">
                  {service.titleJa}
                </h3>
                <span className="text-[9px] text-[var(--color-gold)] tracking-[0.15em] uppercase block mb-3">
                  {service.titleEn}
                </span>
                <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
