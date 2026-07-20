import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "個人情報保護方針 — Privacy Policy | 花衣庵",
  description: "花衣庵の個人情報保護方針について。",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 sm:py-20 bg-[var(--color-ivory)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase block mb-3 text-center">
              Privacy Policy
            </span>
            <h1 className="font-[var(--font-serif-jp)] text-3xl sm:text-4xl text-[var(--color-indigo)] tracking-wider mb-8 text-center">
              個人情報保護方針
            </h1>
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent mx-auto mb-12" />

            <div className="space-y-8 text-sm text-[var(--color-charcoal-light)] leading-relaxed">
              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  1. 基本方針
                </h2>
                <p>
                  花衣庵（以下「当店」）は、お客さまの個人情報の保護を重要な社会的責務と認識し、
                  個人情報の適正な取り扱いと保護に努めてまいります。当店は、個人情報保護法をはじめとする
                  関連法令およびガイドラインを遵守し、以下の方針に基づき個人情報を取り扱います。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  2. 個人情報の取得
                </h2>
                <p>
                  当店は、以下の目的のために必要な範囲で、お客さまの個人情報を適法かつ公正な手段により取得いたします。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>着物のお仕立て・採寸に関するご予約の受付</li>
                  <li>商品・サービスに関するご案内</li>
                  <li>お客さまからのお問い合わせへの対応</li>
                  <li>展示会・催事のご案内</li>
                  <li>アフターサービスの提供</li>
                </ul>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  3. 個人情報の利用
                </h2>
                <p>
                  当店は、取得した個人情報を、あらかじめ明示した利用目的の範囲内でのみ利用いたします。
                  利用目的を超えて個人情報を利用する必要が生じた場合は、事前にお客さまの同意を得た上で行います。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  4. 個人情報の第三者への提供
                </h2>
                <p>
                  当店は、法令に基づく場合を除き、お客さまの同意を得ることなく個人情報を第三者に提供することはありません。
                  ただし、以下の場合はこの限りではありません。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>法令に基づく場合</li>
                  <li>人の生命、身体または財産の保護のために必要がある場合</li>
                  <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合</li>
                </ul>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  5. 個人情報の管理
                </h2>
                <p>
                  当店は、個人情報の正確性および安全性を確保するため、セキュリティ対策をはじめとする
                  安全管理措置を講じ、個人情報への不正アクセス、紛失、破壊、改ざんおよび漏洩の防止に努めます。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  6. 開示・訂正・削除のご請求
                </h2>
                <p>
                  お客さまご自身の個人情報について、開示・訂正・削除等をご希望の場合は、
                  下記お問い合わせ窓口までご連絡ください。ご本人確認の上、合理的な範囲で速やかに対応いたします。
                </p>
              </div>

              <div>
                <h2 className="font-[var(--font-serif-jp)] text-lg text-[var(--color-indigo)] mb-3">
                  7. お問い合わせ窓口
                </h2>
                <p>
                  個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
                </p>
                <div className="mt-3 p-4 bg-[var(--color-washi)] border border-[var(--color-washi-dark)]">
                  <p>花衣庵 個人情報管理責任者</p>
                  <p>〒604-8156 京都府京都市中京区室町通三条上ル</p>
                  <p>電話：075-000-0000</p>
                  <p>メール：privacy@hanagoromo-an.jp</p>
                </div>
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
