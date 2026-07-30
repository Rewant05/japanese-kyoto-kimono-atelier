import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "花衣庵 — Hanagoromo An | 京の仕立て処",
  description:
    "花衣庵は、京都に工房を構える着物アトリエです。手染め・手織りの正絹を用い、一客ごとに仕立てる誂え着物をお届けいたします。",
  keywords: [
    "着物",
    "kimono",
    "和装",
    "京都",
    "アトリエ",
    "手染め",
    "正絹",
    "振袖",
    "訪問着",
    "花衣庵",
  ],
  openGraph: {
    title: "花衣庵 — Hanagoromo An",
    description: "京の仕立て処。伝統と現代が交差する着物アトリエ。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
