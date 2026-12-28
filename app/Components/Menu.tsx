
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

type Service = [string, string, string];

type Category = {
  id: string;
  number: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  services: Service[];
};

const categories: Category[] = [
  {
    id: "hair",
    number: "01",
    name: "Hair & Beard",
    nameAr: "الشعر واللحية",
    description: "Precision grooming and everyday essentials.",
    descriptionAr: "عناية دقيقة بالشعر واللحية لإطلالة متكاملة.",
    services: [
      ["Hair Cutting", "قص الشعر", "30"],
      ["Beard Setting", "تحديد اللحية", "30"],
      ["Beard Shaving", "حلاقة اللحية", "25"],
      ["Beard Scissor", "تهذيب اللحية بالمقص", "40"],
      ["Beard Coloring", "صبغ اللحية", "40"],
      ["Special Beard Coloring", "صبغ اللحية المميز", "50"],
      ["Hair Coloring", "صبغ الشعر", "50"],
      ["Beard Waxing", "إزالة شعر اللحية بالشمع", "40"],
      ["Face Threading", "إزالة شعر الوجه بالخيط", "20"],
      ["Hair Washing", "غسيل الشعر", "10"],
      ["Hair Washing & Styling", "غسيل وتصفيف الشعر", "25"],
      ["Head Massage", "مساج الرأس", "40"],
      ["Hair Treatment", "علاج الشعر", "50"],
      ["Hair Treatment With Steam", "علاج الشعر بالبخار", "60"],
    ],
  },
  {
    id: "facial",
    number: "02",
    name: "Facial",
    nameAr: "العناية بالوجه",
    description: "Refresh and revitalize your skin.",
    descriptionAr: "انتعاش وتجديد لبشرتك مع علاجات متخصصة.",
    services: [
      ["Golden Facial", "جلسة الوجه الذهبية", "50"],
      ["Golden Facial with Steam", "جلسة الوجه الذهبية بالبخار", "70"],
      ["Diamond Facial", "جلسة الوجه بالألماس", "55"],
      ["Diamond Facial with Steam", "جلسة الوجه بالألماس بالبخار", "75"],
      ["Pearl Facial", "جلسة الوجه باللؤلؤ", "50"],
      ["Pearl Facial with Steam", "جلسة الوجه باللؤلؤ بالبخار", "60"],
      ["Face Mask", "قناع الوجه", "20"],
      ["Black Mask", "القناع الأسود", "20"],
      ["Charcoal Facial", "جلسة الوجه بالفحم", "70"],
      ["Charcoal Facial with Steam", "جلسة الوجه بالفحم والبخار", "100"],
    ],
  },
  {
    id: "hydra",
    number: "03",
    name: "Hydra Facial",
    nameAr: "الهيدرا فيشل",
    description: "Advanced facial cleansing and hydration treatments.",
    descriptionAr: "تنظيف عميق وترطيب متقدم للبشرة.",
    services: [
      ["Hydra Facial Normal", "هيدرا فيشل عادي", "150"],
      ["Hydra Facial Moonster", "هيدرا فيشل مونستر", "200"],
      ["Hydra Facial Sea Soul", "هيدرا فيشل سي سول", "500"],
      ["Hydra Facial O3+", "هيدرا فيشل O3+", "600"],
      ["Orange Galvanic", "جالفانيك البرتقال", "200"],
      ["Gold Galvanic", "جالفانيك الذهب", "200"],
      ["Hydra Cleanup", "تنظيف هيدرا للبشرة", "100"],
    ],
  },
  {
    id: "kids",
    number: "04",
    name: "Kids",
    nameAr: "خدمات الأطفال",
    description: "Grooming and care for younger guests.",
    descriptionAr: "خدمات عناية وتجميل مخصصة للأطفال.",
    services: [
      ["Boy Hair Cutting", "قص شعر الأولاد", "40"],
      ["Girl Hair Cutting", "قص شعر البنات", "50"],
      ["Kids Pedicure", "باديكير للأطفال", "40"],
      ["Kids Manicure", "مانيكير للأطفال", "40"],
      ["Henna", "الحناء", "80"],
      ["Keratin Treatment", "علاج الكيراتين", "350 / 700"],
      ["Bangs Hair", "قص الغرة", "30"],
      ["Manicure Color", "طلاء الأظافر", "30"],
      ["Blow-Dry", "تجفيف وتصفيف الشعر", "50"],
      ["Hot Oil Treatment", "علاج الشعر بالزيت الساخن", "50 / 100"],
      ["Wash & Blower", "غسيل وتجفيف الشعر", "100"],
    ],
  },
  {
    id: "keratin",
    number: "05",
    name: "Brazilian Keratin",
    nameAr: "الكيراتين البرازيلي",
    description: "Smoothing treatments for different hair lengths.",
    descriptionAr: "علاجات تنعيم الشعر لمختلف الأطوال.",
    services: [
      ["Short Hair", "الشعر القصير", "200"],
      ["Medium Hair", "الشعر المتوسط", "300"],
      ["Long Hair", "الشعر الطويل", "350"],
    ],
  },
  {
    id: "nails",
    number: "06",
    name: "Nail Care",
    nameAr: "العناية بالأظافر",
    description: "Complete care for hands and feet.",
    descriptionAr: "عناية متكاملة باليدين والقدمين.",
    services: [
      ["Manicure", "مانيكير", "60"],
      ["Pedicure", "باديكير", "60"],
      ["Foot Massage", "مساج القدمين", "60"],
      ["Foot Scrub", "تقشير القدمين", "40"],
    ],
  },
  {
    id: "massage",
    number: "07",
    name: "Massages",
    nameAr: "جلسات المساج",
    description: "Relaxation and therapeutic massage experiences.",
    descriptionAr: "جلسات مساج للاسترخاء والعناية بالجسم.",
    services: [
      ["Thai Massage – 30 minutes", "مساج تايلاندي – 30 دقيقة", "100"],
      ["Thai Massage – 60 minutes", "مساج تايلاندي – 60 دقيقة", "150"],
      ["Relax Massage – 30 minutes", "مساج استرخائي – 30 دقيقة", "80"],
      ["Relax Massage – 60 minutes", "مساج استرخائي – 60 دقيقة", "150"],
      ["Sports Massage – 30 minutes", "مساج رياضي – 30 دقيقة", "110"],
      ["Sports Massage – 60 minutes", "مساج رياضي – 60 دقيقة", "200"],
      ["Therapeutic Massage – 30 minutes", "مساج علاجي – 30 دقيقة", "110"],
      ["Therapeutic Massage – 60 minutes", "مساج علاجي – 60 دقيقة", "200"],
      ["Hot Stone Massage – 30 minutes", "مساج بالأحجار الساخنة – 30 دقيقة", "110"],
      ["Hot Stone Massage – 60 minutes", "مساج بالأحجار الساخنة – 60 دقيقة", "200"],
      ["Fire Towel Massage – 30 minutes", "مساج بمنشفة ساخنة – 30 دقيقة", "110"],
      ["Fire Towel Massage – 60 minutes", "مساج بمنشفة ساخنة – 60 دقيقة", "200"],
      ["Cassat Fire Massage – 30 minutes", "مساج كاسات فاير – 30 دقيقة", "110"],
      ["Cassat Fire Massage – 60 minutes", "مساج كاسات فاير – 60 دقيقة", "200"],
      ["Wood Massage – 30 minutes", "مساج خشبي – 30 دقيقة", "100"],
      ["Wood Massage – 60 minutes", "مساج خشبي – 60 دقيقة", "180"],
    ],
  },
  {
    id: "monthly",
    number: "08",
    name: "Monthly Massage Packages",
    nameAr: "باقات المساج الشهرية",
    description: "Multiple sessions for ongoing relaxation.",
    descriptionAr: "باقات متعددة الجلسات للاسترخاء المستمر.",
    services: [
      ["5 Relaxation Massage Sessions", "5 جلسات مساج استرخائي", "500"],
      ["5 Sports Massage Sessions", "5 جلسات مساج رياضي", "750"],
      ["5 Therapeutic Massage Sessions", "5 جلسات مساج علاجي", "750"],
    ],
  },
  {
    id: "waxing",
    number: "09",
    name: "Waxing",
    nameAr: "إزالة الشعر بالشمع",
    description: "Professional waxing services.",
    descriptionAr: "خدمات احترافية لإزالة الشعر بالشمع.",
    services: [
      ["Under Arm", "منطقة تحت الإبط", "50"],
      ["Chest & Back", "الصدر والظهر", "80"],
      ["Full Body", "كامل الجسم", "300"],
      ["Up & Down", "الجزء العلوي والسفلي", "100"],
      ["Front", "الجزء الأمامي", "70"],
      ["Back", "الظهر", "70"],
      ["Bikini", "منطقة البكيني", "100"],
      ["Legs", "الساقان", "100"],
    ],
  },
  {
    id: "shaving",
    number: "10",
    name: "Shaving",
    nameAr: "الحلاقة",
    description: "Professional shaving services.",
    descriptionAr: "خدمات حلاقة وعناية احترافية.",
    services: [
      ["Under Arm", "منطقة تحت الإبط", "50"],
      ["Front", "الجزء الأمامي", "50"],
      ["Back", "الظهر", "50"],
      ["Bikini", "منطقة البكيني", "70"],
      ["Legs", "الساقان", "80"],
      ["Full Body", "كامل الجسم", "200"],
    ],
  },
  {
    id: "spa",
    number: "11",
    name: "Spa",
    nameAr: "السبا والحمام",
    description: "Traditional bath rituals and rejuvenating treatments.",
    descriptionAr: "طقوس الحمام التقليدية وعلاجات تجديد النشاط.",
    services: [
      ["Normal Moroccan Bath", "حمام مغربي عادي", "150"],
      ["Herbal Bath", "حمام بالأعشاب", "200"],
      ["Bath, Oils & Aromatic", "حمام بالزيوت العطرية", "300"],
      ["Bride Bath", "حمام العروس", "600"],
      ["Moroccan Bath with Herbal", "حمام مغربي بالأعشاب", "200"],
      ["Moroccan Bath with Odoi & Mahlab", "حمام مغربي بالعود والمحلب", "250"],
      ["Turkish Bath", "حمام تركي", "150"],
      ["Energy Bath", "حمام الطاقة", "150"],
      ["Moroccan Bath with Massage", "حمام مغربي مع مساج", "250"],
    ],
  },
  {
    id: "packages",
    number: "12",
    name: "Package Services",
    nameAr: "الباقات المتكاملة",
    description: "Combined treatments for a complete care experience.",
    descriptionAr: "مجموعة من العلاجات لتجربة عناية متكاملة.",
    services: [
      ["Arm & Bikini Shave", "حلاقة الذراعين ومنطقة البكيني", "100"],
      ["Arm & Bikini Wax", "إزالة شعر الذراعين والبكيني بالشمع", "120"],
      ["Manicure, Pedicure & Scrub", "مانيكير وباديكير وتقشير", "150"],
      ["Arm & Bikini Shave + 60 Minutes Massage", "حلاقة الذراعين والبكيني + مساج 60 دقيقة", "180"],
      ["Manicure, Pedicure & Scrub + 30 Minutes Massage", "مانيكير وباديكير وتقشير + مساج 30 دقيقة", "200"],
      ["Full Body Shave & 30 Minutes Massage", "حلاقة كامل الجسم + مساج 30 دقيقة", "220"],
      ["Full Body Wax & 30 Minutes Massage", "إزالة شعر كامل الجسم بالشمع + مساج 30 دقيقة", "250"],
      ["Pedicure, Manicure & 30 Minutes Massage", "باديكير ومانيكير + مساج 30 دقيقة", "150"],
      ["Pedicure, Manicure & Normal Moroccan Bath", "باديكير ومانيكير + حمام مغربي عادي", "220"],
      ["Pedicure, Manicure, 30 Minutes Massage & Normal Moroccan Bath", "باديكير ومانيكير + مساج 30 دقيقة + حمام مغربي عادي", "270"],
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("hair");
  const [language, setLanguage] = useState<"en" | "ar">("en");

  const isArabic = language === "ar";

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(document.documentElement.lang === "ar" ? "ar" : "en");
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => observer.disconnect();
  }, []);

  const active =
    categories.find((category) => category.id === activeCategory) ??
    categories[0];

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative overflow-hidden bg-[#11100F] px-5 py-16 text-[#F8F5F0] sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${
        isArabic ? "font-[var(--font-arabic)]" : "font-[var(--font-sans)]"
      }`}
    >
      {/* BACKGROUND DETAILS */}
      <div className="pointer-events-none absolute -right-48 top-20 h-[500px] w-[500px] rounded-full border border-[#C6AA7D]/[0.07]" />
      <div className="pointer-events-none absolute -right-32 top-36 h-[340px] w-[340px] rounded-full border border-[#C6AA7D]/[0.06]" />

      <div className="relative mx-auto w-full max-w-[1500px]">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-7 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div>
            <span className={`font-semibold text-[#C6AA7D] ${isArabic ? "text-base tracking-normal" : "text-sm uppercase tracking-[0.24em]"}`}>
              {isArabic ? "تجربة فالكون" : "The Falcon Experience"}
            </span>

            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {isArabic ? "الخدمات والعلاجات" : "Services & Treatments"}
            </h2>
          </div>

          <div className={`flex items-center gap-3 text-[#A9A096] ${isArabic ? "text-base sm:text-lg" : "text-sm sm:text-base"}`}>
            <span className="h-px w-8 bg-[#C6AA7D]" />
            <span>
              {isArabic ? "12 فئة" : "12 Categories"}
            </span>
            <span className="text-white/25">/</span>
            <span>
              {isArabic ? "الأسعار بالدرهم" : "Prices in AED"}
            </span>
          </div>
        </motion.div>

        {/* MOBILE CATEGORY GRID: all categories are visible without horizontal scrolling */}
        <div className="mb-7 rounded-2xl border border-white/10 bg-[#191816] p-3 sm:p-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between gap-3 px-1">
            <p className={`font-semibold text-[#C6AA7D] ${isArabic ? "text-base" : "text-xs uppercase tracking-[0.18em]"}`}>
              {isArabic ? "تصفح جميع الخدمات" : "Explore all services"}
            </p>
            <span className="text-xs tabular-nums text-[#938A7F]">
              {categories.length} {isArabic ? "فئة" : "categories"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`flex min-h-[76px] min-w-0 flex-col items-start justify-between rounded-xl border p-3 text-start transition-all duration-200 active:scale-[0.98] sm:min-h-[82px] sm:p-4 ${
                    isActive
                      ? "border-[#C6AA7D] bg-[#C6AA7D] text-[#171512] shadow-[0_4px_18px_rgba(198,170,125,0.12)]"
                      : "border-white/10 bg-white/[0.025] text-[#E4DED4] hover:border-[#C6AA7D]/50 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className={`text-[10px] font-semibold tabular-nums ${isActive ? "text-[#171512]/65" : "text-[#A18E70]"}`}>
                    {category.number}
                  </span>
                  <span className={`w-full break-words font-semibold leading-snug ${isArabic ? "text-base sm:text-lg" : "text-sm sm:text-base"}`}>
                    {isArabic ? category.nameAr : category.name}
                  </span>
                  <span className={`mt-1 text-[10px] ${isActive ? "text-[#171512]/65" : "text-[#938A7F]"}`}>
                    {category.services.length} {isArabic ? "خدمة" : "services"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MENU LAYOUT */}
        <div className="grid items-start gap-7 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-14">
          {/* DESKTOP CATEGORY SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#191816] p-3">
              <p className={`px-4 pb-3 pt-2 font-semibold text-[#9A8C78] ${isArabic ? "text-base" : "text-sm uppercase tracking-[0.2em]"}`}>
                {isArabic ? "تصفح الفئات" : "Browse Categories"}
              </p>

              <div className="space-y-1">
                {categories.map((category) => {
                  const isActive = activeCategory === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      aria-pressed={isActive}
                      className={`group flex min-h-14 w-full items-center gap-3 rounded-xl px-4 text-start transition-all duration-300 ${
                        isActive
                          ? "bg-[#C6AA7D] text-[#171512]"
                          : "text-[#D0C9BE] hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <span
                        className={`text-xs tabular-nums ${
                          isActive ? "text-[#171512]/65" : "text-[#9A8C78]"
                        }`}
                      >
                        {category.number}
                      </span>

                      <span className={`font-medium ${isArabic ? "text-lg leading-8" : "text-base"}`}>
                        {isArabic ? category.nameAr : category.name}
                      </span>

                     <span className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-1">
  {isArabic ? (
    <ArrowLeft size={16} strokeWidth={1.6} />
  ) : (
    <ArrowRight size={16} strokeWidth={1.6} />
  )}
</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* SERVICE LIST PANEL */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#191816]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active.id}-${language}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                {/* CATEGORY TITLE */}
                <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-5 sm:px-7 sm:py-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tracking-wider text-[#C6AA7D] sm:text-base">
                        {active.number}
                      </span>

                      <span className="h-px w-7 bg-[#C6AA7D]/60" />

                      <span className={`text-[#928779] ${isArabic ? "text-base" : "text-sm uppercase tracking-[0.18em]"}`}>
                        {isArabic ? "فئة الخدمات" : "Service Category"}
                      </span>
                    </div>

                    <h3 className={`mt-2 font-serif text-[#F8F5F0] ${isArabic ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>
                      {isArabic ? active.nameAr : active.name}
                    </h3>

                    <p className={`mt-1 leading-8 text-[#A9A096] ${isArabic ? "text-lg sm:text-lg" : "text-base sm:text-lg"}`}>
                      {isArabic
                        ? active.descriptionAr
                        : active.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start rounded-full border border-white/10 px-3 py-2 md:self-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6AA7D]" />
                    <span className={`font-medium text-[#D4CABC] ${isArabic ? "text-lg sm:text-lg" : "text-base sm:text-base"}`}>
                      {active.services.length}{" "}
                      {isArabic ? "خدمة" : "Services"}
                    </span>
                  </div>
                </div>

                {/* PRICE TABLE HEADER */}
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.025] px-5 py-3 sm:px-7">
                  <span className={`font-semibold text-[#9A9185] ${isArabic ? "text-base" : "text-sm uppercase tracking-[0.16em]"}`}>
                    {isArabic ? "الخدمة" : "Service"}
                  </span>

                  <span className={`font-semibold text-[#C6AA7D] ${isArabic ? "text-base" : "text-sm uppercase tracking-[0.16em]"}`}>
                    {isArabic ? "السعر · درهم" : "Price · AED"}
                  </span>
                </div>

                {/* SERVICE ROWS */}
                <div className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-2 md:divide-y-0 md:gap-x-8 md:px-7">
                  {active.services.map(([name, nameAr, price], index) => (
                    <motion.div
                      key={`${active.id}-${index}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(index * 0.025, 0.25),
                        ease,
                      }}
                      className="group flex min-h-[62px] items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4 transition-colors duration-200 hover:bg-white/[0.035] sm:min-h-[66px] sm:px-7 md:px-0"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-1 text-sm tabular-nums text-[#817665] sm:text-base">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className={`leading-8 text-[#E4DED4] transition-colors group-hover:text-[#C6AA7D] ${isArabic ? "text-xl sm:text-xl md:text-lg" : "text-lg sm:text-lg md:text-base"}`}>
                          {isArabic ? nameAr : name}
                        </span>
                      </div>

                      <span
                        dir="ltr"
                        className="shrink-0 whitespace-nowrap text-lg font-semibold tabular-nums text-[#C6AA7D] sm:text-xl"
                      >
                        <span className="mr-1 text-sm font-medium text-[#9A8C78] sm:text-sm">
                          AED
                        </span>
                        {price}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* CATEGORY FOOTER */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-7">
                  <span className={`text-[#938A7F] ${isArabic ? "text-lg sm:text-lg" : "text-base sm:text-base"}`}>
                    {isArabic
                      ? "جميع الأسعار بالدرهم الإماراتي."
                      : "All prices are in UAE Dirhams."}
                  </span>

                  <a
                    href="#contact"
                    className={`inline-flex min-h-12 items-center gap-2 font-semibold text-[#C6AA7D] transition-colors hover:text-[#F8F5F0] ${isArabic ? "text-lg sm:text-lg" : "text-base sm:text-lg"}`}
                  >
                    {isArabic ? "احجز هذه الخدمة" : "Book this service"}
                     <span className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-1">
  {isArabic ? (
    <ArrowLeft size={16} strokeWidth={1.6} />
  ) : (
    <ArrowRight size={16} strokeWidth={1.6} />
  )}
</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#C6AA7D]/20 bg-[#191816] p-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7"
        >
          <div>
            <h3 className={`font-serif text-[#F8F5F0] ${isArabic ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>
              {isArabic
                ? "هل أنت مستعد لزيارتك القادمة؟"
                : "Ready for your next visit?"}
            </h3>

            <p className={`mt-2 leading-7 text-[#A9A096] ${isArabic ? "text-base sm:text-lg" : "text-base sm:text-lg"}`}>
              {isArabic
                ? "تواصل مع فريقنا لتنسيق موعدك."
                : "Get in touch with our team to plan your appointment."}
            </p>
          </div>

          <a
            href="#contact"
            className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#C6AA7D] px-7 py-3 font-semibold text-[#171512] transition-all duration-300 hover:bg-[#D7BD96] ${isArabic ? "text-lg" : "text-base sm:text-lg"}`}
          >
            {isArabic ? "احجز موعدك" : "Book An Appointment"}
            <span className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-1">
  {isArabic ? (
    <ArrowLeft size={16} strokeWidth={1.6} />
  ) : (
    <ArrowRight size={16} strokeWidth={1.6} />
  )}
</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
