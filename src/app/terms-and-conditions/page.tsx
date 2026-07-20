import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ご利用規約 — Terms & Conditions | 花衣庵",
  description: "花衣庵のご利用規約。ウェブサイトおよびサービスの利用条件をご確認ください。",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 sm:py-20 bg-[var(--color-ivory)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3 text-center">
              Terms &amp; Conditions
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl text-[var(--color-indigo)] tracking-wider mb-8 text-center">
              ご利用規約
            </h1>
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-12" />

            <div className="space-y-8 text-sm text-[var(--color-charcoal-light)] leading-relaxed">
              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第1条（適用範囲）
                </h2>
                <p>
                  本規約は、花衣庵（以下「当店」）が提供するウェブサイトおよびサービス（以下「本サービス」）の
                  利用に関する条件を定めるものです。本サービスをご利用いただくお客さま（以下「利用者」）は、
                  本規約に同意の上でご利用ください。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第2条（サービス内容）
                </h2>
                <p>当店は、以下のサービスを提供いたします。</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>着物・帯・和装小物の誂え制作</li>
                  <li>採寸・お仕立て相談のご予約受付</li>
                  <li>工房見学のご案内</li>
                  <li>染め直し・仕立替え・お手入れサービス</li>
                  <li>着付けレッスン</li>
                  <li>展示会・催事の情報提供</li>
                </ul>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第3条（ご注文・お取引）
                </h2>
                <p>
                  誂え着物のご注文は、当店工房でのお打ち合わせを経て成立するものとします。
                  ご注文後のキャンセルについては、制作工程の進行状況に応じてキャンセル料が発生する場合がございます。
                  詳細はお打ち合わせ時にご説明いたします。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第4条（知的財産権）
                </h2>
                <p>
                  本サービスに掲載されているすべてのコンテンツ（文章、画像、デザイン、意匠図案等）の
                  著作権およびその他の知的財産権は、当店または正当な権利者に帰属します。
                  利用者は、当店の事前の書面による許可なく、これらのコンテンツを複製、転載、改変、
                  再配布することはできません。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第5条（免責事項）
                </h2>
                <p>
                  当店は、本サービスの内容の正確性、完全性、有用性等について、いかなる保証も行いません。
                  本サービスの利用により利用者に生じた損害について、当店に故意または重大な過失がある場合を除き、
                  当店は一切の責任を負いません。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第6条（規約の変更）
                </h2>
                <p>
                  当店は、必要に応じて本規約を変更することがあります。変更後の規約は、
                  本サービス上に掲載した時点から効力を生じるものとします。
                  重要な変更がある場合は、本サービス上で適切にお知らせいたします。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  第7条（準拠法・管轄裁判所）
                </h2>
                <p>
                  本規約の解釈および適用は、日本法に準拠するものとします。
                  本サービスに関して紛争が生じた場合は、京都地方裁判所を第一審の専属的合意管轄裁判所とします。
                </p>
              </div>

              <div className="text-xs text-[var(--color-charcoal-light)]/60 pt-4 border-t border-[var(--color-washi-dark)]">
                <p>制定日：令和六年四月一日</p>
                <p>最終改定日：令和六年四月一日</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
