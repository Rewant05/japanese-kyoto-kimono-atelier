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

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const bodyStyle = document.body.style;
    const previousPosition = bodyStyle.position;
    const previousTop = bodyStyle.top;
    const previousWidth = bodyStyle.width;
    const previousOverflow = bodyStyle.overflow;
    const previousOverscrollBehavior = bodyStyle.overscrollBehavior;

    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.width = "100%";
    bodyStyle.overflow = "hidden";
    bodyStyle.overscrollBehavior = "none";

    return () => {
      bodyStyle.position = previousPosition;
      bodyStyle.top = previousTop;
      bodyStyle.width = previousWidth;
      bodyStyle.overflow = previousOverflow;
      bodyStyle.overscrollBehavior = previousOverscrollBehavior;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled || isOpen
          ? "bg-[var(--color-ivory)]/98 backdrop-blur-md shadow-[0_1px_0_rgba(201,169,110,0.2)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[var(--nav-height)] items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2 leading-none"
            onClick={() => setIsOpen(false)}
          >
            <span className="block whitespace-nowrap font-[var(--font-serif-jp)] text-xl sm:text-2xl font-semibold leading-none text-[var(--color-indigo)] tracking-wider">
              花衣庵
            </span>
            <span className="hidden sm:block text-[10px] text-[var(--color-gold)] tracking-[0.2em] uppercase font-light leading-none">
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
            className="relative flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
            aria-label="メニュー"
            aria-expanded={isOpen}
          >
            <span
              className={`absolute w-6 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "rotate-45" : "-translate-y-2"
              }`}
            />
            <span
              className={`absolute w-6 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute w-6 h-[1.5px] bg-[var(--color-indigo)] transition-all duration-300 ${
                isOpen ? "-rotate-45" : "translate-y-2"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        aria-hidden={!isOpen}
        className={`fixed bottom-0 left-0 right-0 top-[var(--nav-height)] z-[90] overflow-y-auto overscroll-contain bg-[var(--color-ivory)]/98 backdrop-blur-lg transition-all duration-300 lg:hidden ${
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex min-h-full w-full max-w-sm flex-col items-stretch justify-center gap-2 px-6 py-10">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="group flex min-h-12 items-center justify-center text-center"
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.4s ease ${i * 0.06}s`,
              }}
            >
              <span className="block max-w-full break-keep font-[var(--font-serif-jp)] text-xl leading-tight text-[var(--color-indigo)] transition-colors group-hover:text-[var(--color-gold)]">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
