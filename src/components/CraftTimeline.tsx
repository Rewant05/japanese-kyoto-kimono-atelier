"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    stepJa: "意匠",
    stepEn: "Design",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    description:
      "お客さまとの対話から、季節や場面にふさわしい意匠を描きおこします。配色・模様・地紋すべてを一客ごとに設計。",
  },
  {
    stepJa: "染色",
    stepEn: "Dyeing",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11.25l-3-3m0 0l-3 3m3-3v7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description:
      "天然の植物染料と化学染料を使い分け、友禅染め・ぼかし染め・絞り染めなど伝統技法で正絹を染め上げます。",
  },
  {
    stepJa: "織り",
    stepEn: "Weaving",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    description:
      "西陣の熟練織師が手機で一目ずつ織り上げます。綴織・紋織など、意匠に応じた最適な織技法を選びます。",
  },
  {
    stepJa: "仕立て",
    stepEn: "Tailoring",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0010.607 12m3.736 0l7.794 4.5-.802.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664" />
      </svg>
    ),
    description:
      "採寸データに基づき、和裁師が一針ずつ手縫いで仕立てます。裏地・八掛の配色まで細部にこだわります。",
  },
  {
    stepJa: "合わせ",
    stepEn: "Fitting",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    description:
      "完成した着物を実際にお召しいただき、着姿の確認と微調整を行います。帯・小物のコーディネートもご提案。",
  },
];

export default function CraftTimeline() {
  const ref = useScrollReveal(0.05);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Craftsmanship
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl tracking-wider mb-4">
            匠の工程
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-ivory)]/60 max-w-md mx-auto leading-relaxed">
            一着の着物が完成するまで、五つの工程を経て丁寧に仕上げます。
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[var(--color-gold)]/40 via-[var(--color-gold)] to-[var(--color-gold)]/40" />

          <div className="space-y-10 md:space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.stepEn}
                className={`scroll-reveal relative md:flex md:items-center md:min-h-[140px] ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* Content */}
                <div
                  className={`md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 mb-2 ${
                      i % 2 === 0 ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span className="text-[var(--color-gold)]">{step.icon}</span>
                    <div>
                      <span className="font-[var(--font-serif-jp)] text-xl text-[var(--color-ivory)]">
                        {step.stepJa}
                      </span>
                      <span className="text-[10px] text-[var(--color-gold)]/60 tracking-wider uppercase ml-2">
                        {step.stepEn}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-ivory)]/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-gold)] shadow-[0_0_12px_rgba(201,169,110,0.4)]" />
                </div>

                {/* Empty space for other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
