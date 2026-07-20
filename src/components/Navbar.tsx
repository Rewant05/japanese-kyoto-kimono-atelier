"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "ホーム", en: "Home" },
  { href: "/about", label: "花衣庵について", en: "About" },
  { href: "/collections", label: "作品集", en: "Collections" },
  { href: "/atelier", label: "工房", en: "Atelier" },
  { href: "/craft", label: "匠の技", en: "Craftsmanship" },
  { href: "/fittings", label: "ご予約", en: "Fittings" },
  { href: "/contact", label: "お問合せ", en: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-ivory)]/95 backdrop-blur-md shadow-[0_1px_0_rgba(201,169,110,0.2)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setIsOpen(false)}
          >
            <span className="font-[var(--font-serif-jp)] text-xl sm:text-2xl font-semibold text-[var(--color-indigo)] tracking-wider">
              花衣庵
            </span>
            <span className="hidden sm:inline text-[10px] text-[var(--color-gold)] tracking-[0.2em] uppercase font-light">
              Hanagoromo An
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm text-[var(--color-charcoal)] hover:text-[var(--color-indigo)] transition-colors duration-300 group"
              >
                <span className="font-[var(--font-serif-jp)]">
                  {link.label}
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[var(--color-gold)] transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="メニュー"
            aria-expanded={isOpen}
          >
            <span
              className={`block w-5 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[4.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[4.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-[var(--color-ivory)]/98 backdrop-blur-lg transition-all duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pb-20">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="group text-center"
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.4s ease ${i * 0.06}s`,
              }}
            >
              <span className="block font-[var(--font-serif-jp)] text-xl text-[var(--color-indigo)] group-hover:text-[var(--color-gold)] transition-colors">
                {link.label}
              </span>
              <span className="block text-[10px] text-[var(--color-charcoal-light)] tracking-[0.15em] uppercase mt-1">
                {link.en}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
