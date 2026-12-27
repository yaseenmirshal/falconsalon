
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    number: "01",
    title: {
      en: "Expert Craft",
      ar: "حرفية وإتقان",
    },
    description: {
      en: "Precision in every cut and every detail.",
      ar: "دقة في كل قصة شعر واهتمام بأدق التفاصيل.",
    },
  },
  {
    number: "02",
    title: {
      en: "Personal Style",
      ar: "أسلوبك الخاص",
    },
    description: {
      en: "Grooming that complements your individuality.",
      ar: "عناية تعكس شخصيتك وتبرز أسلوبك المميز.",
    },
  },
  {
    number: "03",
    title: {
      en: "Premium Comfort",
      ar: "راحة استثنائية",
    },
    description: {
      en: "A refined space to relax and recharge.",
      ar: "مساحة راقية للاسترخاء وتجديد نشاطك.",
    },
  },
];

export default function About() {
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

  return (
    <section
      id="about"
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative isolate overflow-hidden bg-[#F8F6F2] px-5 pb-20 pt-24 text-[#242321] sm:px-8 sm:pb-24 sm:pt-28 lg:flex lg:min-h-screen lg:items-center lg:px-12 lg:py-24 ${
        isArabic
          ? "font-[var(--font-arabic)]"
          : "font-[var(--font-sans)]"
      }`}
    >
      {/* Dark-to-light wave transition */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 -translate-y-px">
        <svg
          className="block h-9 w-full sm:h-14 lg:h-20"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 0H1440V35C1200 95 960 100 720 65C480 30 240 10 0 70V0Z"
            fill="#11100F"
          />
        </svg>
      </div>

      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-0 h-[440px] w-[440px] rounded-full border border-[#C6AA7D]/15" />
      <div className="pointer-events-none absolute -right-28 top-32 -z-0 h-[330px] w-[330px] rounded-full border border-[#C6AA7D]/15" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px]">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className={`mb-9 flex items-center justify-between sm:mb-12 lg:mb-14 ${
            isArabic ? "flex-row-reverse" : ""
          }`}
        >
          <div
            className={`flex min-w-0 items-center gap-2.5 sm:gap-3 ${
              isArabic ? "flex-row-reverse" : ""
            }`}
          >
            <span className="h-px w-6 shrink-0 bg-[#AE9165] sm:w-9" />

            <span
              className={`whitespace-nowrap text-[13px] font-semibold text-[#987D57] sm:text-[12px] lg:text-[11px] ${
                isArabic
                  ? "tracking-normal"
                  : "tracking-[0.16em] sm:tracking-[0.25em]"
              }`}
            >
              {isArabic ? "تجربة فالكون" : "THE FALCON EXPERIENCE"}
            </span>
          </div>

          <span
            className={`hidden text-[12px] text-[#9B9489] sm:block ${
              isArabic ? "" : "tracking-[0.2em]"
            }`}
          >
            {isArabic ? "أكثر من مجرد عناية" : "MORE THAN GROOMING"}
          </span>
        </motion.div>

        {/* Main Content */}
        <div
          className={`grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 xl:gap-20 ${
            isArabic ? "lg:[direction:rtl]" : ""
          }`}
        >

          {/* Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: isArabic ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="relative mx-auto w-full max-w-[760px] lg:mx-0"
          >
            {/* Main Image */}
            <div className="group relative aspect-[1.08/1] overflow-hidden rounded-[20px] bg-[#E6DED2] sm:aspect-[1.2/1] sm:rounded-[24px] lg:aspect-[1.12/1]">
              <img
                src="/falcon shop.png"
                alt={
                  isArabic
                    ? "التصميم الداخلي لصالون فالكون للرجال"
                    : "Modern Falcon men's salon interior"
                }
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />

              {/* Image Caption */}
              <div
                className={`absolute bottom-5 sm:bottom-8 ${
                  isArabic
                    ? "left-24 right-5 text-right sm:left-8 sm:right-8"
                    : "left-5 right-24 text-left sm:left-8 sm:right-8"
                }`}
              >
                <p
                  className={`text-[11px] text-white/85 sm:text-[12px] ${
                    isArabic
                      ? ""
                      : "tracking-[0.25em] sm:tracking-[0.3em]"
                  }`}
                >
                  {isArabic ? "صالون فالكون للرجال" : "FALCON MENS SALON"}
                </p>

                <p
                  className={`mt-2 max-w-full text-2xl leading-tight text-white sm:text-4xl ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "font-[var(--font-serif)] italic"
                  }`}
                >
                  {isArabic
                    ? "وقتك. أسلوبك."
                    : "Your time. Your style."}
                </p>
              </div>
            </div>

            {/* Floating Secondary Image */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
                rotate: isArabic ? -3 : 3,
              }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className={`absolute -bottom-5 ${
                isArabic ? "-left-2 sm:-left-5" : "-right-2 sm:-right-5"
              } h-[105px] w-[90px] overflow-hidden rounded-[14px] border-[4px] border-[#F8F6F2] shadow-xl sm:-bottom-7 sm:h-[155px] sm:w-[135px] sm:rounded-[18px] sm:border-[5px]`}
            >
              <img
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=500&q=85"
                alt={
                  isArabic
                    ? "حلاق محترف أثناء العمل"
                    : "Professional barber at work"
                }
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Decorative Brand Mark */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className={`absolute -top-4 hidden h-16 w-16 items-center justify-center rounded-full border border-[#AE9165]/50 bg-[#F8F6F2] lg:flex lg:h-20 lg:w-20 ${
                isArabic ? "-right-4" : "-left-4"
              }`}
            >
              <span className="font-[var(--font-serif)] text-3xl italic text-[#AE9165]">
                F
              </span>
            </motion.div>

            {/* Image Corner Detail */}
            <div
              className={`pointer-events-none absolute -bottom-3 hidden h-20 w-20 border-[#AE9165]/50 sm:block ${
                isArabic
                  ? "-right-3 rounded-br-[22px] border-b border-r"
                  : "-left-3 rounded-bl-[22px] border-b border-l"
              }`}
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isArabic ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className={`min-w-0 lg:pl-1 ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <p
              className={`mb-4 text-[12px] font-semibold text-[#987D57] sm:mb-5 sm:text-[13px] ${
                isArabic ? "" : "tracking-[0.25em] sm:tracking-[0.28em]"
              }`}
            >
              {isArabic ? "عن فالكون" : "ABOUT FALCON"}
            </p>

            {/* Responsive Headline */}
            <h2
              className={`max-w-[650px] text-[#242321] ${
                isArabic
                  ? "font-[var(--font-arabic)] text-[clamp(2.2rem,8vw,4.4rem)] leading-[1.5] tracking-normal"
                  : "font-[var(--font-serif)] text-[clamp(2.5rem,9vw,4.7rem)] leading-[1.02] tracking-[-0.045em] sm:text-[clamp(3.3rem,6vw,4.7rem)] lg:text-[clamp(2.8rem,4.2vw,4.7rem)]"
              }`}
            >
              {isArabic ? (
                <>
                  أكثر من مجرد صالون.
                  <br />
                  <span className="text-[#AD9169]">
                    تجربة عناية متكاملة.
                  </span>
                </>
              ) : (
                <>
                  More Than a Salon.
                  <br />
                  <span className="italic text-[#AD9169]">
                    A Grooming Experience.
                  </span>
                </>
              )}
            </h2>

            <div
              className={`mt-5 h-px w-14 bg-[#B99B6C] sm:mt-6 sm:w-16`}
            />

            {/* Description */}
            <p
              className={`mt-5 max-w-[560px] text-[16px] leading-[1.85] text-[#625D55] sm:mt-6 sm:text-[17px] sm:leading-[1.95] lg:text-[16px] ${
                isArabic
                  ? "font-[var(--font-arabic)] text-[18px] leading-[2] sm:text-[19px] lg:text-[18px]"
                  : ""
              }`}
            >
              {isArabic
                ? "في فالكون، نؤمن بأن العناية الشخصية تبدأ من التفاصيل. من قصات الشعر الدقيقة إلى اللمسات النهائية، كل زيارة تمنحك فرصة لتجديد إطلالتك وتعزيز ثقتك بنفسك والاستمتاع بتجربة عناية استثنائية."
                : "At Falcon, we believe great grooming is personal. From precision haircuts to the finishing details, every visit is an opportunity to look sharper, feel confident and enjoy a better grooming experience."}
            </p>

            {/* Features */}
            <div className="mt-7 grid grid-cols-1 border-t border-[#DED8CE] sm:mt-8 sm:grid-cols-3 sm:gap-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.number}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + index * 0.1,
                    ease,
                  }}
                  className="group border-b border-[#DED8CE] py-4 sm:border-b-0 sm:py-5"
                >
                  <span
                    dir="ltr"
                    className="font-[var(--font-serif)] text-sm italic text-[#AD9169]"
                  >
                    {feature.number}
                  </span>

                  <h3
                    className={`mt-2 text-[22px] text-[#242321] transition-colors duration-300 group-hover:text-[#AD9169] sm:text-[26px] ${
                      isArabic
                        ? "font-[var(--font-arabic)]"
                        : "font-[var(--font-serif)]"
                    }`}
                  >
                    {feature.title[language]}
                  </h3>

                  <p
                    className={`mt-2 max-w-[260px] text-[15px] leading-[1.8] text-[#625D55] sm:text-[15px] lg:text-[13px] ${
                      isArabic ? "leading-[2] text-[16px] sm:text-[16px]" : ""
                    }`}
                  >
                    {feature.description[language]}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#services"
              className={`group mt-7 inline-flex min-h-[48px] items-center justify-center gap-4 rounded-full bg-[#242321] px-7 py-4 text-[13px] font-semibold text-[#F8F6F2] transition-all duration-300 hover:bg-[#AD9169] sm:mt-8 sm:gap-5 sm:px-8 sm:text-[13px] ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "tracking-[0.13em]"
              }`}
            >
              {isArabic ? "اكتشف خدماتنا" : "EXPLORE OUR SERVICES"}

              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                {isArabic ? "←" : "→"}
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
