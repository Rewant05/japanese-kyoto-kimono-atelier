"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function FittingReservation() {
  const ref = useScrollReveal(0.1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-ivory)]" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 scroll-reveal">
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
            Fitting Reservation
          </span>
          <h2 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl md:text-5xl text-[var(--color-indigo)] tracking-wider mb-4">
            採寸のご予約
          </h2>
          <div className="gold-divider mt-4 mb-6" />
          <p className="text-sm text-[var(--color-charcoal-light)] max-w-md mx-auto leading-relaxed">
            完全予約制にて、お客さまお一人おひとりに十分なお時間をいただき、
            丁寧な採寸と打ち合わせを行います。
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12 scroll-reveal">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-washi)] flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[var(--color-gold)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-[var(--font-serif-jp)] text-xl text-[var(--color-indigo)] mb-2">
              ご予約を承りました
            </h3>
            <p className="text-sm text-[var(--color-charcoal-light)]">
              担当者より二営業日以内にご連絡を差し上げます。
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 scroll-reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                  お名前 <span className="text-[var(--color-sakura-muted)]">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  placeholder="花衣 花子"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                  お電話番号
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  placeholder="075-000-0000"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                メールアドレス <span className="text-[var(--color-sakura-muted)]">*</span>
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                placeholder="hanako@example.com"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                ご希望の日時
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                ご用途・ご要望
              </label>
              <select className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors">
                <option value="">お選びください</option>
                <option value="furisode">振袖（成人式・結納）</option>
                <option value="homongi">訪問着（結婚式・パーティー）</option>
                <option value="iromuji">色無地（茶会・法事）</option>
                <option value="komon">小紋（お出かけ・観劇）</option>
                <option value="obi">帯・小物のご相談</option>
                <option value="restoration">染め直し・仕立替え</option>
                <option value="other">その他</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[var(--color-charcoal)] mb-2 font-[var(--font-serif-jp)]">
                メッセージ
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-[var(--color-washi)] border border-[var(--color-washi-dark)] text-sm text-[var(--color-charcoal)] focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none"
                placeholder="ご要望やご質問がございましたらお気軽にお書きください。"
              />
            </div>

            <div className="text-center pt-2">
              <button type="submit" className="btn-primary">
                予約を送信する
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
