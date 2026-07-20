"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ContactSection() {
  const ref = useScrollReveal(0.1);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-washi)]" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Contact
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            お問合せ
          </h2>
          <div className="gold-divider mt-4 mb-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 scroll-reveal">
          {/* Contact info */}
          <div>
            <h3 className="font-[var(--font-serif-jp)] text-xl text-[var(--color-indigo)] mb-6">
              花衣庵 京都本店
            </h3>

            <div className="space-y-5 text-sm text-[var(--color-charcoal-light)]">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div>
                  <p>〒604-8156</p>
                  <p>京都府京都市中京区室町通三条上ル</p>
                  <p>役行者町368</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span>075-000-0000</span>
              </div>

              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <span>info@hanagoromo-an.jp</span>
              </div>

              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p>営業時間：10:00 – 18:00</p>
                  <p className="text-xs text-[var(--color-charcoal-light)]/60">
                    定休日：水曜日・第三火曜日
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 bg-[var(--color-ivory)] border border-[var(--color-washi-dark)]">
              <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                <span className="text-[var(--color-gold)] font-[var(--font-serif-jp)]">ご来店について</span>
                <br />
                工房見学・ご相談は完全予約制です。お電話またはメールにて事前にご予約をお願いいたします。
                最寄り駅：地下鉄烏丸線「烏丸御池」駅より徒歩5分。
              </p>
            </div>
          </div>

          {/* Map placeholder / decorative */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 bg-[var(--color-ivory)] border border-[var(--color-washi-dark)] p-8 flex items-center justify-center min-h-[280px]">
              <div className="text-center">
                <svg className="w-12 h-12 text-[var(--color-gold)]/30 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                <p className="font-[var(--font-serif-jp)] text-sm text-[var(--color-indigo)]">
                  京都市中京区
                </p>
                <p className="text-[10px] text-[var(--color-charcoal-light)] mt-1">
                  烏丸御池駅より徒歩5分
                </p>
                <p className="text-[9px] text-[var(--color-gold)] tracking-wider uppercase mt-3">
                  Kyoto, Nakagyo-ku
                </p>
              </div>
            </div>

            <a
              href="/fittings"
              className="btn-primary text-center justify-center"
            >
              採寸のご予約はこちら
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
