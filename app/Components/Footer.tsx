
"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  MessageCircle,
  Phone,
  MapPin,
} from "lucide-react";
import Image from "next/image";

const WHATSAPP_NUMBER = "971585877664";

const navigation = [
  { en: "Home", ar: "الرئيسية", href: "#home" },
  { en: "Our Story", ar: "قصتنا", href: "#about" },
  { en: "Services", ar: "خدماتنا", href: "#services" },
  { en: "Gallery", ar: "معرض الصور", href: "#gallery" },
  { en: "Contact", ar: "اتصل بنا", href: "#contact" },
];

const services = [
  { en: "Hair & Beard", ar: "الشعر واللحية" },
  { en: "Facial Treatments", ar: "علاجات الوجه" },
  { en: "Massage & Spa", ar: "المساج والسبا" },
  { en: "Nail Care", ar: "العناية بالأظافر" },
  { en: "Waxing", ar: "إزالة الشعر بالشمع" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[17px] w-[17px]"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="0.8"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[17px] w-[17px]"
      >
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.7V13h2.7v8h3.1Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: <MessageCircle size={17} strokeWidth={1.6} />,
  },
];

export default function Footer() {
  const [language, setLanguage] = useState<"en" | "ar">("en");

  const isArabic = language === "ar";
  const arabicFont = isArabic ? "font-[var(--font-arabic)]" : "";

  // Detect language changes from the Navbar
  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(
        document.documentElement.lang === "ar" ? "ar" : "en"
      );
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => observer.disconnect();
  }, []);

  const content = {
    eyebrow: isArabic ? "أسلوبك. حرفيتنا." : "YOUR STYLE. OUR CRAFT.",
    heading: isArabic ? "تألّق بمظهرك." : "Look Sharp.",
    headingAccent: isArabic
      ? "واستمتع بالتميّز."
      : "Feel Exceptional.",
    description: isArabic
      ? "خصص وقتاً لنفسك. اكتشف تجربة عناية مصممة لتناسب أسلوبك وراحتك وثقتك بنفسك."
      : "Make time for yourself. Discover a grooming experience designed around your style, comfort and confidence.",
    book: isArabic ? "احجز زيارتك" : "Book Your Visit",
    brandDescription: isArabic
      ? "أكثر من مجرد عناية شخصية. مكان يجمع بين الدقة والأسلوب الشخصي والراحة."
      : "More than grooming. A place where precision, personal style and comfort come together.",
    explore: isArabic ? "استكشف" : "EXPLORE",
    ourServices: isArabic ? "خدماتنا" : "OUR SERVICES",
    getInTouch: isArabic ? "تواصل معنا" : "GET IN TOUCH",
    location: isArabic
      ? "مدينة شخبوط، أبوظبي، الإمارات"
      : "Shakhbout City, Abu Dhabi, UAE",
    crafted: isArabic
      ? "صُنع بعناية واهتمام بالتفاصيل."
      : "Crafted with attention to detail.",
    rights: isArabic
      ? "جميع الحقوق محفوظة."
      : "All rights reserved.",
    backToTop: isArabic ? "العودة إلى الأعلى" : "Back to top",
  };

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative overflow-hidden bg-[#F8F6F2] px-3 pb-3 pt-5 text-[#F8F5F0] sm:px-5 sm:pb-5 ${arabicFont}`}
    >
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#242321] sm:rounded-[36px] lg:rounded-[44px]">

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border border-white/[0.06] sm:h-[550px] sm:w-[550px]" />

        <div className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full border border-white/[0.06] sm:h-[420px] sm:w-[420px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[420px] w-[420px] rounded-full border border-white/[0.05]" />

        <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

          {/* Top CTA */}
          <div className="flex flex-col gap-7 border-b border-white/10 py-12 sm:py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
            <div className="max-w-3xl">
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6AA7D] sm:text-xs">
                <span className="h-px w-7 bg-[#C6AA7D]" />
                {content.eyebrow}
              </span>

              <h2
                className={`text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] tracking-tight ${
                  isArabic
                    ? "font-[var(--font-arabic)]"
                    : "font-[var(--font-serif)]"
                }`}
              >
                {content.heading}
                <br />
                <span className="italic text-[#C6AA7D]">
                  {content.headingAccent}
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
                {content.description}
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full border border-[#C6AA7D]/60 bg-[#C6AA7D] py-2 pl-6 pr-2 text-sm font-semibold text-[#242321] transition hover:bg-[#E9DFD0]"
            >
              {content.book}

              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#242321] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={19} />
              </span>
            </a>
          </div>

          {/* Footer content */}
          <div className="grid gap-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1fr] lg:gap-12 lg:py-16">

            {/* Brand */}
            <div className="max-w-sm">
              <a href="#home" className="inline-flex items-center gap-3">
                <span className="sr-only">Falcon Beauty Lounge</span>
              </a>

              <p className="mt-6 text-sm leading-7 text-white/50">
                {content.brandDescription}
              </p>

              {/* Social links */}
              <div className="mt-7 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition duration-300 hover:border-[#C6AA7D] hover:bg-[#C6AA7D] hover:text-[#242321]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6AA7D]">
                {content.explore}
              </h3>

              <ul className="space-y-4">
                {navigation.map((item) => (
                  <li key={item.en}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#C6AA7D] transition-all duration-300 group-hover:w-4" />
                      {isArabic ? item.ar : item.en}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6AA7D]">
                {content.ourServices}
              </h3>

              <ul className="space-y-4">
                {services.map((service) => (
                  <li key={service.en}>
                    <a
                      href="#services"
                      className="text-sm text-white/60 transition hover:text-white"
                    >
                      {isArabic ? service.ar : service.en}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6AA7D]">
                {content.getInTouch}
              </h3>

              <div className="space-y-5">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-white/65 transition hover:text-white"
                >
                  <MessageCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-[#C6AA7D]"
                  />

                  <span dir="ltr">+971 58 587 7664</span>
                </a>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="flex items-start gap-3 text-sm text-white/65 transition hover:text-white"
                >
                  <Phone
                    size={17}
                    className="mt-0.5 shrink-0 text-[#C6AA7D]"
                  />

                  <span dir="ltr">+971 58 587 7664</span>
                </a>

                <div className="flex items-start gap-3 text-sm text-white/65">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-[#C6AA7D]"
                  />

                  <span>{content.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Large brand wordmark */}
          <div className="overflow-hidden border-b border-white/10 pb-8 sm:pb-10">
            <div className="flex w-full justify-center overflow-hidden border-b border-white/10 px-3 pb-7 sm:px-6 sm:pb-10">
              <Image
                src="/falconlogo.png"
                alt="Falcon Beauty Lounge"
                width={1000}
                height={300}
                quality={100}
                className="h-auto w-[90%] max-w-[850px] select-none object-contain sm:w-[85%] lg:w-[75%]"
              />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-center justify-between gap-5 py-6 text-center sm:flex-row sm:text-start">
            <p className="text-[11px] text-white/40">
              © 2026{" "}
              <a
                href="https://ranzomtech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C6AA7D] transition-colors duration-300 hover:text-white"
              >
                RanzomTech
              </a>
              . {content.rights}
            </p>

            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
              {content.crafted}
            </p>

            <a
              href="#home"
              aria-label={content.backToTop}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#C6AA7D]/50 text-[#C6AA7D] transition hover:bg-[#C6AA7D] hover:text-[#242321]"
            >
              <ArrowUp
                size={19}
                className="transition-transform group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
