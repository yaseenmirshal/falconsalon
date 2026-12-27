
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";


const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2000&q=90",
    alt: {
      en: "Men's haircut and professional grooming",
      ar: "قصات شعر رجالية وعناية احترافية",
    },
    label: {
      en: "THE ART OF PRECISION",
      ar: "فن الدقة والإتقان",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=90",
    alt: {
      en: "Contemporary barbershop interior",
      ar: "تصميم داخلي عصري لصالون حلاقة",
    },
    label: {
      en: "A BETTER GROOMING EXPERIENCE",
      ar: "تجربة عناية استثنائية",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=2000&q=90",
    alt: {
      en: "Modern men's grooming and hairstyle",
      ar: "تصفيف شعر وعناية عصرية للرجال",
    },
    label: {
      en: "DEFINED BY DETAIL",
      ar: "التميز في كل التفاصيل",
    },
  },
];

const benefits = [
  {
    icon: "✧",
    title: {
      en: "EXPERT BARBERS",
      ar: "حلاقون محترفون",
    },
    description: {
      en: "Skilled professionals who care.",
      ar: "خبراء يهتمون بأدق التفاصيل.",
    },
  },
  {
    icon: "✂",
    title: {
      en: "PREMIUM PRODUCTS",
      ar: "منتجات متميزة",
    },
    description: {
      en: "Quality products for better grooming.",
      ar: "منتجات عالية الجودة لعناية أفضل.",
    },
  },
  {
    icon: "▦",
    title: {
      en: "EASY BOOKING",
      ar: "حجز سهل",
    },
    description: {
      en: "Book your appointment with ease.",
      ar: "احجز موعدك بكل سهولة.",
    },
  },
  {
    icon: "◇",
    title: {
      en: "HYGIENE FIRST",
      ar: "النظافة أولاً",
    },
    description: {
      en: "Clean, safe and professional care.",
      ar: "عناية نظيفة وآمنة واحترافية.",
    },
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {

    const [activeSlide, setActiveSlide] = useState(0);

const currentSlide = slides[activeSlide] ?? slides[0];
  const [language, setLanguage] = useState<"en" | "ar">("en");

  const isArabic = language === "ar";

  // Detect language selected in Navbar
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

  // Automatic image carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      dir={isArabic ? "rtl" : "ltr"}
      className={`overflow-hidden bg-[#11100F] px-4 pb-4 pt-24 text-[#F5F0E8] sm:px-6 sm:pb-6 sm:pt-28 lg:px-10 lg:pt-28 ${
        isArabic
          ? "font-[var(--font-arabic)]"
          : "font-[var(--font-sans)]"
      }`}
    >
      {/* MAIN HERO */}
      <div
        className={`mx-auto grid min-h-[690px] max-w-[1600px] overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#191816] lg:min-h-[calc(100svh-190px)] lg:grid-cols-[0.88fr_1.12fr] lg:rounded-[30px] ${
          isArabic ? "lg:[direction:rtl]" : ""
        }`}
      >
        {/* LEFT CONTENT */}
        <div className="relative flex items-center px-7 py-14 sm:px-12 sm:py-16 lg:px-[11%] lg:py-12 xl:px-[13%]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className={`w-full max-w-[570px] ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {/* Eyebrow */}
            <div
              className={`mb-8 flex items-center gap-3 ${
                isArabic ? "flex-row-reverse" : ""
              }`}
            >
              <span className="h-px w-9 bg-[#B99B6C]" />

              <span
                className={`text-[10px] font-medium text-[#C6AA7D] sm:text-[11px] ${
                  isArabic
                    ? "tracking-normal"
                    : "tracking-[0.2em] sm:tracking-[0.25em]"
                }`}
              >
                {isArabic
                  ? "صالون فالكون للرجال · الإمارات"
                  : "FALCON MENS SALON · UAE"}
              </span>
            </div>

         
{/* Headline */}
<h1
  className={`font-medium text-[#F5F0E8] ${
    isArabic
      ? "font-[var(--font-arabic)] text-[clamp(2.7rem,8vw,5.5rem)] leading-[1.5] tracking-normal"
      : "font-[var(--font-serif)] text-[clamp(3.8rem,6.2vw,6.5rem)] leading-[0.94] tracking-[-0.055em]"
  }`}
>
  {isArabic ? (
    <>
      أسلوبك
      <br />
      <span className="text-[#C6AA7D]">معيار تميّزك.</span>
    </>
  ) : (
    <>
      Your Style.
      <br />
      <span className="italic text-[#C6AA7D]">
        Your Standard.
      </span>
    </>
  )}
</h1>

<div
  className={`mt-9 h-px w-16 bg-[#B99B6C]/80 ${
    isArabic ? "mr-0" : "ml-0"
  }`}
/>

{/* Description */}
<p
  className={`mt-7 max-w-[420px] text-[14px] leading-[2] text-[#B7B0A5] sm:text-[16px] ${
    isArabic
      ? "font-[var(--font-arabic)] text-[15px] leading-[2.2] sm:text-[17px]"
      : ""
  }`}
>
  {isArabic ? (
    <>
      عناية راقية. اهتمام بكل التفاصيل.
      <br />
      تجربة متكاملة للعناية بالرجل العصري.
    </>
  ) : (
    <>
      Premium grooming. Personalized care.
      <br />
      A complete experience for the modern man.
    </>
  )}
</p>


          
{/* Buttons */}
<div
  className={`mt-10 flex flex-wrap gap-3 ${
    isArabic ? "justify-start" : "justify-start"
  }`}
>
  <a
    href="#contact"
    className={`group inline-flex min-h-[60px] items-center justify-center gap-5 rounded-md bg-[#C6AA7D] px-7 text-[12px] font-semibold text-[#171512] transition-all duration-300 hover:bg-[#E0C69C] sm:px-9 sm:text-[13px] ${
      isArabic
        ? "font-[var(--font-arabic)] tracking-normal"
        : "tracking-[0.08em]"
    }`}
  >
    {isArabic ? "احجز موعدك الآن" : "BOOK YOUR APPOINTMENT"}

    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
      {isArabic ? "←" : "→"}
    </span>
  </a>

  <a
    href="#services"
    className={`inline-flex min-h-[60px] items-center justify-center rounded-md border border-white/20 px-7 text-[12px] font-semibold text-[#F5F0E8] transition-all duration-300 hover:border-[#C6AA7D] hover:bg-white/[0.05] sm:px-9 sm:text-[13px] ${
      isArabic
        ? "font-[var(--font-arabic)] tracking-normal"
        : "tracking-[0.08em]"
    }`}
  >
    {isArabic ? "اكتشف خدماتنا" : "VIEW SERVICES"}
  </a>
</div>


            {/* Brand Signature */}
            <div
              className={`mt-12 flex items-center gap-4 border-t border-white/10 pt-7 ${
                isArabic ? "flex-row-reverse" : ""
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B99B6C]/50">
  <Image
    src="/favicon.png"
    alt="Falcon Salon"
    width={40}
    height={40}
    className="h-full w-full object-contain p-1"
  />
</div>

              <div>
                <p
                  className={`text-[10px] font-medium text-[#E9DFD0] ${
                    isArabic
                      ? "font-[var(--font-arabic)] tracking-normal"
                      : "tracking-[0.15em]"
                  }`}
                >
                  {isArabic ? "معايير فالكون" : "THE FALCON STANDARD"}
                </p>

                <p
                  className={`mt-1 text-[11px] leading-[1.8] text-white/40 ${
                    isArabic ? "font-[var(--font-arabic)]" : ""
                  }`}
                >
                  {isArabic
                    ? "أناقة بإتقان. وثقة في كل التفاصيل."
                    : "Style with precision. Confidence in every detail."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT IMAGE CAROUSEL */}
        <div className="group relative min-h-[440px] overflow-hidden bg-[#242321] lg:m-3 lg:ml-0 lg:rounded-[22px]">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: 5.8, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <img
                src={slides[activeSlide].image}
                alt={slides[activeSlide].alt[language]}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Image Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
          <div className="absolute inset-0 bg-black/10" />

          {/* Slide Number */}
          <div
            dir="ltr"
            className="absolute right-7 top-7 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] tracking-[0.2em] text-white backdrop-blur-md sm:right-9 sm:top-9"
          >
            0{activeSlide + 1}
            <span className="mx-2 text-white/40">/</span>
            0{slides.length}
          </div>

          {/* Bottom Image Information */}
          <div
            className={`absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4 sm:bottom-10 sm:left-10 sm:right-10 ${
              isArabic ? "flex-row-reverse" : ""
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSlide}-${language}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className={isArabic ? "text-right" : "text-left"}
              >
                <p
                  className={`text-[9px] text-white/65 ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "tracking-[0.2em]"
                  }`}
                >
                  {isArabic
                    ? "صالون فالكون للرجال"
                    : "FALCON MENS SALON"}
                </p>

                <p
                  className={`mt-2 text-xl text-white sm:text-3xl ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "font-[var(--font-serif)] italic"
                  }`}
                >
                  {slides[activeSlide].label[language]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Manual Controls */}
            <div className="flex shrink-0 items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.label.en}
                  onClick={() => setActiveSlide(index)}
                  aria-label={
                    isArabic
                      ? `عرض الشريحة ${index + 1}`
                      : `Show slide ${index + 1}`
                  }
                  aria-current={activeSlide === index}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? "w-9 bg-[#D6B98C]"
                      : "w-4 bg-white/40 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BENEFITS STRIP */}
      <div className="mx-auto mt-4 max-w-[1600px] overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#191816] sm:mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title.en}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease,
              }}
              className={`group flex items-center gap-5 border-b border-white/[0.08] px-6 py-7 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:px-7 lg:py-8 lg:last:border-r-0 xl:px-9 ${
                isArabic ? "flex-row-reverse text-right" : ""
              }`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B99B6C]/30 font-[var(--font-serif)] text-[29px] text-[#C6AA7D] transition-all duration-500 group-hover:border-[#C6AA7D] group-hover:bg-[#C6AA7D]/10">
                {benefit.icon}
              </span>

              <div className="min-w-0">
                <h3
                  className={`text-[10px] font-semibold text-[#F5F0E8] sm:text-[11px] ${
                    isArabic
                      ? "font-[var(--font-arabic)] tracking-normal"
                      : "tracking-[0.1em]"
                  }`}
                >
                  {benefit.title[language]}
                </h3>

                <p
                  className={`mt-2 max-w-[190px] text-[11px] leading-[1.8] text-[#A49C91] ${
                    isArabic ? "font-[var(--font-arabic)]" : ""
                  }`}
                >
                  {benefit.description[language]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
