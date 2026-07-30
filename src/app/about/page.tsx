import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata: Metadata = {
  title: "花衣庵について — About | 花衣庵",
  description: "花衣庵の歴史と理念。京都で受け継がれる着物の伝統を、現代に繋ぐアトリエです。",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 sm:py-28 bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
              About Hanagoromo An
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-6xl tracking-wider mb-6">
              花衣庵について
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-8" />
            <p className="text-sm text-[var(--color-ivory)]/60 max-w-xl mx-auto leading-relaxed">
              京の町家に工房を構え、三代にわたり着物の誂えを手がけてまいりました。
              伝統の技を守りながら、現代の暮らしに寄り添う和装をご提案いたします。
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-20 bg-[var(--color-ivory)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
                  Philosophy
                </span>
                <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider mb-6">
                  一糸一心
                </h2>
                <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed mb-4">
                  花衣庵は「一糸一心」を理念に掲げ、一本の糸にも心を込めて着物をお作りしております。
                  お客さまの想いを丹念に汲み取り、季節の色彩や文様の意味を大切にしながら、
                  世界にただ一つの着物をお仕立てします。
                </p>
                <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed mb-4">
                  正絹の選定から意匠の設計、染色、織り、仕立てまで——すべての工程を自社工房で一貫して行うからこそ、
                  細部にまでこだわった着物をお届けすることができます。
                </p>
                <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed">
                  私たちが目指すのは、着る方の人生に寄り添い、世代を超えて受け継がれる着物です。
                  結婚式の振袖から、茶会の色無地、日常のお出かけ着まで、
                  あらゆるお着物のご相談を承ります。
                </p>
              </div>

              <div className="h-72 sm:h-96 rounded-sm relative overflow-hidden group">
                <Image 
                  src="/images/hero-kimono.png"
                  alt="Philosophy - Luxurious Kimono Fabric"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700" />
                <div className="absolute bottom-6 right-6 font-[var(--font-serif-jp)] text-3xl text-white/40 drop-shadow-sm">
                  匠
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-20 bg-[var(--color-washi)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
                History
              </span>
              <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider mb-4">
                沿革
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto" />
            </div>

            <div className="space-y-8 max-w-2xl mx-auto">
              {[
                { year: "昭和三十二年", event: "初代・花衣安太郎が京都室町にて呉服商「花衣」を創業。" },
                { year: "昭和五十年", event: "二代目が工房を併設し、染色から仕立てまでの一貫制作を開始。" },
                { year: "平成十年", event: "現在の町家に移転。「花衣庵」として着物アトリエへ転身。" },
                { year: "平成二十年", event: "三代目が海外での和装展示を開始。パリ・ミラノに出展。" },
                { year: "令和元年", event: "現代着物コレクション「四季綴」を発表。若い世代への和装普及に取り組む。" },
              ].map((item) => (
                <div key={item.year} className="flex gap-6 items-start">
                  <div className="shrink-0 w-28 text-right">
                    <span className="font-[var(--font-serif-jp)] text-sm text-[var(--color-gold)]">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex-1 border-l border-[var(--color-gold)]/30 pl-6">
                    <p className="text-sm text-[var(--color-charcoal-light)] leading-relaxed">
                      {item.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-[var(--color-ivory)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3">
                Values
              </span>
              <h2 className="font-[var(--font-serif-jp)] text-2xl sm:text-3xl text-[var(--color-indigo)] tracking-wider">
                大切にしていること
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  titleJa: "素材への敬意",
                  desc: "蚕から生まれる一本の絹糸を無駄にしない。天然染料の力を最大限に引き出す。素材と向き合い、その声を聴くことが私たちの出発点です。",
                },
                {
                  titleJa: "対話の仕立て",
                  desc: "着物は着る方の人生の一場面に寄り添うもの。お客さまとの丁寧な対話を通じて、想いを形にする——それが花衣庵の「仕立て」です。",
                },
                {
                  titleJa: "未来への継承",
                  desc: "伝統技法を守りながら、新しい感性を取り入れる。次世代に着物の美しさと楽しさを伝え、和装文化の継承に貢献します。",
                },
              ].map((value) => (
                <div key={value.titleJa} className="text-center p-6">
                  <h3 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-4">
                    {value.titleJa}
                  </h3>
                  <p className="text-xs text-[var(--color-charcoal-light)] leading-relaxed">
                    {value.desc}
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
