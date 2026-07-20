import Link from "next/link";

const footerSections = [
  {
    title: "花衣庵",
    links: [
      { href: "/about", label: "花衣庵について" },
      { href: "/atelier", label: "工房のご案内" },
      { href: "/craft", label: "匠の技" },
    ],
  },
  {
    title: "作品・ご予約",
    links: [
      { href: "/collections", label: "作品集" },
      { href: "/fittings", label: "採寸のご予約" },
      { href: "/contact", label: "お問合せ" },
    ],
  },
  {
    title: "ご案内",
    links: [
      { href: "/privacy-policy", label: "個人情報保護方針" },
      { href: "/terms-and-conditions", label: "ご利用規約" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-indigo-deep)] text-[var(--color-ivory)]">
      {/* Gold accent line */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-[var(--font-serif-jp)] text-2xl tracking-wider mb-2">
              花衣庵
            </h3>
            <p className="text-[10px] text-[var(--color-gold)] tracking-[0.2em] uppercase mb-4">
              Hanagoromo An
            </p>
            <p className="text-sm text-[var(--color-ivory)]/70 leading-relaxed max-w-xs">
              京都に工房を構え、手染め・手織りの正絹による誂え着物を一客ごとにお仕立てしております。
            </p>
            <div className="mt-6 flex items-center gap-1 text-xs text-[var(--color-gold)]/60">
              <span>〒604-8156</span>
              <span className="mx-1">|</span>
              <span>京都市中京区</span>
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-[var(--font-serif-jp)] text-sm text-[var(--color-gold)] tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-ivory)]/60 hover:text-[var(--color-ivory)] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[var(--color-ivory)]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-ivory)]/40">
            © {new Date().getFullYear()} 花衣庵 Hanagoromo An. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[var(--color-ivory)]/40">
            <Link
              href="/privacy-policy"
              className="hover:text-[var(--color-ivory)]/70 transition-colors"
            >
              Privacy
            </Link>
            <span>·</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[var(--color-ivory)]/70 transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
