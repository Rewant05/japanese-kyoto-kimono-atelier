import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FittingReservation from "@/components/FittingReservation";

export const metadata: Metadata = {
  title: "採寸のご予約 — Fittings | 花衣庵",
  description: "花衣庵の採寸・お仕立て相談のご予約。完全予約制で丁寧にご対応いたします。",
};

export default function FittingsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              Fittings
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              採寸のご予約
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              花衣庵は完全予約制です。お客さまお一人おひとりに十分なお時間をいただき、
              丁寧な採寸とお打ち合わせを行います。
            </p>
          </div>
        </section>

        {/* Flow */}
        <section className="py-20 bg-[var(--color-washi)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider mb-4">
                ご予約の流れ
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              {[
                { step: "01", title: "ご予約", desc: "下記フォームまたはお電話にてご予約ください。" },
                { step: "02", title: "ご来店", desc: "京都本店にお越しいただき、ご要望をお伺いします。" },
                { step: "03", title: "採寸", desc: "約20カ所の寸法を丁寧に計測いたします。" },
                { step: "04", title: "お打合せ", desc: "生地・色・文様をお選びいただき、意匠を決定します。" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <span className="font-[var(--font-serif-jp)] text-2xl text-[var(--color-gold)]">
                    {item.step}
                  </span>
                  <h3 className="font-[var(--font-serif-jp)] text-sm text-[var(--color-indigo)] mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FittingReservation />

        {/* FAQ */}
        <section className="py-16 bg-[var(--color-washi)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-[var(--font-serif-jp)] text-2xl text-[var(--color-indigo)] tracking-wider mb-4">
                よくあるご質問
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto" />
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "採寸にはどのくらい時間がかかりますか？",
                  a: "初回は約90分〜120分を頂戴しております。採寸のほか、生地選び・意匠のお打ち合わせも含みます。",
                },
                {
                  q: "着物が完成するまでの期間はどのくらいですか？",
                  a: "通常、ご注文から約3〜6ヶ月で完成いたします。振袖や礼装は工程が多いため、お早めのご相談をおすすめします。",
                },
                {
                  q: "予算はどのくらいですか？",
                  a: "誂え着物は35万円〜、帯は15万円〜を目安にご案内しております。素材や技法によって異なりますので、お気軽にご相談ください。",
                },
              ].map((faq) => (
                <div key={faq.q} className="bg-[var(--color-ivory)] p-5 border border-[var(--color-washi-dark)]">
                  <h3 className="font-[var(--font-serif-jp)] text-sm text-[var(--color-indigo)] mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
