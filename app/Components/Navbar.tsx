
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
  Languages,
} from "lucide-react";

const links = {
  en: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
  ar: [
    { label: "الرئيسية", href: "#home" },
    { label: "من نحن", href: "#about" },
    { label: "خدماتنا", href: "#services" },
    { label: "المعرض", href: "#gallery" },
    { label: "اتصل بنا", href: "#contact" },
  ],
};

export default function Navbar() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isArabic = language === "ar";
  const navLinks = links[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <nav
        className={`relative mx-auto flex h-[70px] max-w-[1440px] items-center justify-between rounded-full px-4 transition-all duration-500 sm:h-[78px] sm:px-6 lg:px-8 ${
          scrolled || menuOpen
            ? "border border-[#E7E0D6] bg-[#F8F6F2]/95 shadow-[0_8px_35px_rgba(36,35,33,0.10)] backdrop-blur-2xl"
            : "border border-white/15 bg-[#171615]/30 shadow-[0_8px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="Falcon Beauty Lounge home"
          onClick={closeMenu}
          className="group flex min-w-0 shrink-0 items-center"
        >
          <Image
            src="/falconlogo.png"
            alt="Falcon Beauty Lounge"
            width={580}
            height={180}
            priority
            quality={100}
            unoptimized
            className="h-auto w-[192px] object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:w-[145px] lg:w-[235px]"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative rounded-full px-4 py-3 text-[11px] font-medium transition-all duration-300 xl:px-5 ${
                scrolled
                  ? "text-[#55504A] hover:bg-[#242321] hover:text-white"
                  : "text-white/85 hover:bg-white hover:text-[#242321]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Language Switch */}
          <button
            onClick={toggleLanguage}
            aria-label="Switch website language"
            className={`flex h-10 items-center gap-2 rounded-full border px-3 text-[11px] font-semibold transition-all duration-300 sm:h-11 sm:px-4 ${
              scrolled || menuOpen
                ? "border-[#D8CBB9] text-[#55504A] hover:border-[#8D8173] hover:bg-[#EDE7DF]"
                : "border-white/25 text-white hover:bg-white/15"
            }`}
          >
            <Languages size={15} strokeWidth={1.7} />
            <span>{isArabic ? "EN" : "العربية"}</span>
          </button>

          {/* Booking Button */}
          <a
            href="#contact"
            className={`group hidden h-11 items-center gap-3 rounded-full px-5 text-[10px] font-semibold tracking-[0.12em] transition-all duration-300 sm:flex ${
              scrolled
                ? "bg-[#242321] text-[#F8F5F0] hover:bg-[#8D8173]"
                : "bg-[#C6AA7D] text-[#242321] hover:bg-[#E9DFD0]"
            }`}
          >
            <span>
              {isArabic ? "احجز موعدك" : "BOOK NOW"}
            </span>

            <ArrowUpRight
              size={16}
              strokeWidth={1.8}
              absoluteStrokeWidth
              className="block shrink-0 text-current transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 lg:hidden sm:h-11 sm:w-11 ${
              scrolled || menuOpen
                ? "bg-[#242321] text-white"
                : "border border-white/25 bg-white/10 text-white"
            }`}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.7} />
            ) : (
              <Menu size={20} strokeWidth={1.7} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`mx-auto mt-2 max-w-[1440px] overflow-hidden rounded-[26px] border border-[#E7E0D6] bg-[#F8F6F2] shadow-[0_15px_45px_rgba(36,35,33,0.14)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? "visible max-h-[520px] translate-y-0 opacity-100"
            : "invisible pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 pt-3 sm:px-7">
          {/* Mobile Navigation Links */}
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-[#DED6CA] py-4 text-[#242321] transition-colors duration-300 hover:text-[#8D8173]"
              >
                <span
                  className={`text-[23px] ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "font-[var(--font-serif)]"
                  }`}
                >
                  {link.label}
                </span>

                {/* SVG Arrow - Prevents Safari Emoji Rendering */}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8CBB9] text-[#8D8173] transition-all duration-300 group-hover:border-[#242321] group-hover:bg-[#242321] group-hover:text-white">
                  {isArabic ? (
                    <ArrowLeft
                      size={16}
                      strokeWidth={1.6}
                      className="block"
                    />
                  ) : (
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.6}
                      className="block"
                    />
                  )}
                </span>
              </a>
            ))}
          </div>

          {/* Mobile Booking CTA */}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-5 flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#242321] px-5 text-[11px] font-semibold tracking-[0.13em] text-white transition-colors duration-300 hover:bg-[#8D8173]"
          >
            {isArabic ? "احجز موعدك" : "BOOK AN APPOINTMENT"}

            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              className="block shrink-0"
            />
          </a>

          {/* Mobile Footer */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8D8173]">
              FALCON BEAUTY LOUNGE
            </span>

            <button
              onClick={toggleLanguage}
              className="text-[11px] font-semibold text-[#55504A] transition-colors hover:text-[#8D8173]"
            >
              {isArabic ? "Switch to English" : "التغيير إلى العربية"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
