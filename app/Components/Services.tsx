
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowUpLeft,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    id: "hair",
    number: "01",
    title: { en: "Hair & Beard", ar: "الشعر واللحية" },
    subtitle: {
      en: "The art of looking sharp.",
      ar: "فن الإطلالة الأنيقة.",
    },
    description: {
      en: "From precision haircuts to detailed beard grooming, every detail is finished with care.",
      ar: "من قصات الشعر الدقيقة إلى العناية المتقنة باللحية، نهتم بكل التفاصيل لنمنحك إطلالة أنيقة.",
    },
    items: [
      { en: "Hair Cutting", ar: "قص الشعر" },
      { en: "Beard Setting", ar: "تصفيف اللحية" },
      { en: "Beard Shaving", ar: "حلاقة اللحية" },
      { en: "Beard Scissor", ar: "تهذيب اللحية بالمقص" },
      { en: "Beard Coloring", ar: "صبغ اللحية" },
      { en: "Special Beard Coloring", ar: "صبغ اللحية الخاص" },
      { en: "Hair Coloring", ar: "صبغ الشعر" },
      { en: "Beard Waxing", ar: "إزالة شعر اللحية بالشمع" },
      { en: "Face Threading", ar: "إزالة شعر الوجه بالخيط" },
      { en: "Hair Washing", ar: "غسيل الشعر" },
      { en: "Hair Washing & Styling", ar: "غسيل وتصفيف الشعر" },
      { en: "Head Massage", ar: "مساج الرأس" },
      { en: "Hair Treatment", ar: "علاج الشعر" },
      { en: "Hair Treatment With Steam", ar: "علاج الشعر بالبخار" },
    ],
    image:
      "https://i.pinimg.com/1200x/a9/55/8a/a9558a5b52c5e542b785a5cb61639b84.jpg",
    alt: {
      en: "Professional barber shaping a client's hairstyle and beard",
      ar: "حلاق محترف يصفف شعر العميل ولحيته",
    },
    size: "large",
  },
  {
    id: "facial",
    number: "02",
    title: { en: "Facial Treatments", ar: "علاجات الوجه" },
    subtitle: {
      en: "A fresher side of you.",
      ar: "إطلالة أكثر نضارة.",
    },
    description: {
      en: "Refresh your skin with facial treatments designed to cleanse, nourish and revive.",
      ar: "استعد نضارة بشرتك مع علاجات مصممة لتنظيف البشرة وتغذيتها وتجديد حيويتها.",
    },
    items: [
      { en: "Golden Facial", ar: "تنظيف الوجه بالذهب" },
      { en: "Golden Facial with Steam", ar: "تنظيف الوجه بالذهب والبخار" },
      { en: "Diamond Facial", ar: "تنظيف الوجه بالألماس" },
      { en: "Diamond Facial with Steam", ar: "تنظيف الوجه بالألماس والبخار" },
      { en: "Pearl Facial", ar: "تنظيف الوجه باللؤلؤ" },
      { en: "Pearl Facial with Steam", ar: "تنظيف الوجه باللؤلؤ والبخار" },
      { en: "Face Mask", ar: "قناع الوجه" },
      { en: "Black Mask", ar: "القناع الأسود" },
      { en: "Charcoal Facial", ar: "تنظيف الوجه بالفحم" },
      { en: "Charcoal Facial with Steam", ar: "تنظيف الوجه بالفحم والبخار" },
    ],
    image:
      "https://i.pinimg.com/736x/d5/95/08/d59508d2fe8126f299fb40a91fbbbd76.jpg",
    alt: {
      en: "Professional facial treatment",
      ar: "جلسة عناية احترافية بالوجه",
    },
  },
  {
    id: "hydra",
    number: "03",
    title: { en: "Hydra Facial", ar: "الهيدرا فيشل" },
    subtitle: {
      en: "Deep hydration. Renewed confidence.",
      ar: "ترطيب عميق. نضارة متجددة.",
    },
    description: {
      en: "Discover advanced facial cleansing and hydration treatments for refreshed-looking skin.",
      ar: "اكتشف علاجات متطورة لتنظيف البشرة وترطيبها بعمق للحصول على بشرة أكثر انتعاشاً.",
    },
    items: [
      { en: "Hydra Facial Normal", ar: "هيدرا فيشل عادي" },
      { en: "Hydra Facial Moonster", ar: "هيدرا فيشل مونستر" },
      { en: "Hydra Facial Sea Soul", ar: "هيدرا فيشل سي سول" },
      { en: "Hydra Facial O3+", ar: "هيدرا فيشل O3+" },
      { en: "Orange Galvanic", ar: "جلفانيك البرتقال" },
      { en: "Gold Galvanic", ar: "جلفانيك الذهب" },
      { en: "Hydra Cleanup", ar: "تنظيف هيدرا" },
    ],
    image:
      "https://i.pinimg.com/736x/99/0d/ab/990dabd5f080d09590a07b943128e8bc.jpg",
    alt: {
      en: "Hydra facial treatment",
      ar: "جلسة هيدرا فيشل",
    },
  },
  {
    id: "kids",
    number: "04",
    title: { en: "Kids", ar: "خدمات الأطفال" },
    subtitle: {
      en: "Little styles. Big smiles.",
      ar: "إطلالات صغيرة وابتسامات كبيرة.",
    },
    description: {
      en: "A range of grooming and care services created for younger guests.",
      ar: "مجموعة من خدمات العناية والتجميل المصممة خصيصاً لضيوفنا الصغار.",
    },
    items: [
      { en: "Boy Hair Cutting", ar: "قص شعر الأولاد" },
      { en: "Girl Hair Cutting", ar: "قص شعر البنات" },
      { en: "Kids Pedicure", ar: "باديكير للأطفال" },
      { en: "Kids Manicure", ar: "مانيكير للأطفال" },
      { en: "Henna", ar: "الحناء" },
      { en: "Keratin Treatment", ar: "علاج الكيراتين" },
      { en: "Bangs Hair", ar: "قص الغرة" },
      { en: "Manicure Color", ar: "طلاء الأظافر" },
      { en: "Blow-Dry", ar: "تجفيف وتصفيف الشعر" },
      { en: "Hot Oil Treatment", ar: "علاج الزيت الساخن" },
      { en: "Wash & Blower", ar: "غسيل وتجفيف الشعر" },
    ],
    image:
      "https://i.pinimg.com/736x/97/2b/b4/972bb4307faaea26831c35b541274ef4.jpg",
    alt: {
      en: "Kids grooming services",
      ar: "خدمات العناية بالأطفال",
    },
  },
  {
    id: "keratin",
    number: "05",
    title: { en: "Brazilian Keratin", ar: "الكيراتين البرازيلي" },
    subtitle: {
      en: "Smoothness with a refined finish.",
      ar: "نعومة ولمسة نهائية أنيقة.",
    },
    description: {
      en: "Hair smoothing treatments tailored to different hair lengths.",
      ar: "علاجات لتنعيم الشعر، مصممة لتناسب أطوال الشعر المختلفة.",
    },
    items: [
      { en: "Short Hair", ar: "شعر قصير" },
      { en: "Medium Hair", ar: "شعر متوسط" },
      { en: "Long Hair", ar: "شعر طويل" },
    ],
    image:
      "https://i.pinimg.com/1200x/a5/86/95/a58695383cb19d95a64934b4ce48df41.jpg",
    alt: {
      en: "Brazilian keratin hair treatment",
      ar: "علاج الشعر بالكيراتين البرازيلي",
    },
  },
  {
    id: "nails",
    number: "06",
    title: { en: "Nail Care", ar: "العناية بالأظافر" },
    subtitle: {
      en: "Care in every detail.",
      ar: "عناية بكل التفاصيل.",
    },
    description: {
      en: "Give your hands and feet the attention they deserve with dedicated care treatments.",
      ar: "امنح يديك وقدميك العناية التي تستحقانها من خلال جلسات متخصصة.",
    },
    items: [
      { en: "Manicure", ar: "مانيكير" },
      { en: "Pedicure", ar: "باديكير" },
      { en: "Foot Massage", ar: "مساج القدمين" },
      { en: "Foot Scrub", ar: "تقشير القدمين" },
    ],
    image:
      "https://i.pinimg.com/1200x/e3/2d/52/e32d527c4d5ee21f68370d5d43163848.jpg",
    alt: {
      en: "Professional nail care",
      ar: "العناية الاحترافية بالأظافر",
    },
  },
  {
    id: "massage",
    number: "07",
    title: { en: "Massage Therapy", ar: "العلاج بالتدليك" },
    subtitle: {
      en: "Pause. Relax. Recharge.",
      ar: "توقف. استرخِ. استعد نشاطك.",
    },
    description: {
      en: "Take a moment away from the everyday with a selection of relaxing and therapeutic massage experiences.",
      ar: "خصص وقتاً لنفسك واستمتع بمجموعة من جلسات التدليك المريحة والعلاجية.",
    },
    items: [
      { en: "Thai Massage", ar: "المساج التايلاندي" },
      { en: "Relax Massage", ar: "مساج الاسترخاء" },
      { en: "Sports Massage", ar: "المساج الرياضي" },
      { en: "Therapeutic Massage", ar: "المساج العلاجي" },
      { en: "Hot Stone Massage", ar: "مساج الأحجار الساخنة" },
      { en: "Fire Towel Massage", ar: "مساج المناشف الساخنة" },
      { en: "Cassat Fire Massage", ar: "مساج كاسات فاير" },
      { en: "Wood Massage", ar: "المساج الخشبي" },
    ],
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
    alt: {
      en: "Relaxing massage therapy",
      ar: "جلسة تدليك للاسترخاء",
    },
    size: "large",
  },
  {
    id: "monthly",
    number: "08",
    title: { en: "Monthly Massage", ar: "باقات المساج الشهرية" },
    subtitle: {
      en: "Make relaxation a routine.",
      ar: "اجعل الاسترخاء جزءاً من روتينك.",
    },
    description: {
      en: "Ongoing massage packages for guests who want to make regular relaxation part of their routine.",
      ar: "باقات مساج مخصصة لمن يرغبون في جعل الاسترخاء والعناية المنتظمة جزءاً من حياتهم.",
    },
    items: [
      { en: "Relaxation Massage Sessions", ar: "جلسات مساج الاسترخاء" },
      { en: "Sports Massage Sessions", ar: "جلسات المساج الرياضي" },
      { en: "Therapeutic Massage Sessions", ar: "جلسات المساج العلاجي" },
    ],
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85",
    alt: {
      en: "Monthly massage packages",
      ar: "باقات المساج الشهرية",
    },
  },
  {
    id: "waxing",
    number: "09",
    title: { en: "Waxing", ar: "إزالة الشعر بالشمع" },
    subtitle: {
      en: "Smooth care. Expert attention.",
      ar: "نعومة وعناية باهتمام متخصص.",
    },
    description: {
      en: "Professional waxing services with attention to comfort and personal care.",
      ar: "خدمات احترافية لإزالة الشعر بالشمع مع الاهتمام بالراحة والعناية الشخصية.",
    },
    items: [
      { en: "Under Arm", ar: "منطقة الإبط" },
      { en: "Chest & Back", ar: "الصدر والظهر" },
      { en: "Full Body", ar: "كامل الجسم" },
      { en: "Up & Down", ar: "الجزء العلوي والسفلي" },
      { en: "Front", ar: "المنطقة الأمامية" },
      { en: "Back", ar: "المنطقة الخلفية" },
      { en: "Bikini", ar: "منطقة البكيني" },
      { en: "Legs", ar: "الساقان" },
    ],
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=85",
    alt: {
      en: "Professional waxing treatment",
      ar: "جلسة إزالة الشعر بالشمع",
    },
  },
  {
    id: "shaving",
    number: "10",
    title: { en: "Shaving", ar: "الحلاقة" },
    subtitle: {
      en: "Clean. Comfortable. Refined.",
      ar: "نظافة وراحة وأناقة.",
    },
    description: {
      en: "Personal grooming services designed for a clean and comfortable finish.",
      ar: "خدمات عناية شخصية تمنحك نتائج نظيفة ومريحة.",
    },
    items: [
      { en: "Under Arm", ar: "منطقة الإبط" },
      { en: "Front", ar: "المنطقة الأمامية" },
      { en: "Back", ar: "المنطقة الخلفية" },
      { en: "Bikini", ar: "منطقة البكيني" },
      { en: "Legs", ar: "الساقان" },
      { en: "Full Body", ar: "كامل الجسم" },
    ],
    image:
      "https://spamambo.com/images/site/category-mens-rituals.jpg",
    alt: {
      en: "Professional shaving service",
      ar: "خدمة حلاقة احترافية",
    },
  },
  {
    id: "spa",
    number: "11",
    title: { en: "Spa & Bath Rituals", ar: "السبا وطقوس الحمام" },
    subtitle: {
      en: "A retreat from the everyday.",
      ar: "استراحة من روتين الحياة اليومية.",
    },
    description: {
      en: "Explore traditional bath experiences and relaxing treatments designed to help you unwind.",
      ar: "اكتشف تجارب الحمام التقليدية وعلاجات الاسترخاء المصممة لتجديد نشاطك.",
    },
    items: [
      { en: "Normal Moroccan Bath", ar: "الحمام المغربي العادي" },
      { en: "Herbal Bath", ar: "الحمام العشبي" },
      { en: "Bath, Oils & Aromatic", ar: "حمام بالزيوت والعطور" },
      { en: "Bride Bath", ar: "حمام العروس" },
      { en: "Moroccan Bath with Herbal", ar: "حمام مغربي بالأعشاب" },
      { en: "Moroccan Bath with Odoi & Mahlab", ar: "حمام مغربي بالعود والمحلب" },
      { en: "Turkish Bath", ar: "الحمام التركي" },
      { en: "Energy Bath", ar: "حمام الطاقة" },
      { en: "Moroccan Bath with Massage", ar: "حمام مغربي مع مساج" },
    ],
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85",
    alt: {
      en: "Spa and Moroccan bath experience",
      ar: "تجربة السبا والحمام المغربي",
    },
    size: "large",
  },
  {
    id: "packages",
    number: "12",
    title: { en: "Signature Packages", ar: "الباقات المميزة" },
    subtitle: {
      en: "More care in one experience.",
      ar: "عناية متكاملة في تجربة واحدة.",
    },
    description: {
      en: "Discover combinations of grooming, massage and spa treatments for a more complete experience.",
      ar: "اكتشف باقات تجمع بين العناية الشخصية والمساج والسبا لتجربة متكاملة.",
    },
    items: [
      { en: "Arm & Bikini Shave", ar: "حلاقة الذراعين والبكيني" },
      { en: "Arm & Bikini Wax", ar: "إزالة شعر الذراعين والبكيني بالشمع" },
      { en: "Manicure, Pedicure & Scrub", ar: "مانيكير وباديكير وتقشير" },
      { en: "Arm & Bikini Shave + Massage", ar: "حلاقة الذراعين والبكيني مع مساج" },
      { en: "Manicure, Pedicure & Scrub + Massage", ar: "مانيكير وباديكير وتقشير مع مساج" },
      { en: "Full Body Shave & Massage", ar: "حلاقة الجسم بالكامل مع مساج" },
      { en: "Full Body Wax & Massage", ar: "إزالة شعر الجسم بالشمع مع مساج" },
      { en: "Pedicure, Manicure & Massage", ar: "باديكير ومانيكير مع مساج" },
      { en: "Pedicure, Manicure & Moroccan Bath", ar: "باديكير ومانيكير مع حمام مغربي" },
      { en: "Pedicure, Manicure, Massage & Moroccan Bath", ar: "باديكير ومانيكير ومساج وحمام مغربي" },
    ],
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=85",
    alt: {
      en: "Signature spa and grooming package",
      ar: "باقة سبا وعناية شخصية مميزة",
    },
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<string | null>(null);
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
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative isolate overflow-hidden bg-[#F8F6F2] text-[#242321] ${
        isArabic
          ? "font-[var(--font-arabic)]"
          : "font-[var(--font-sans)]"
      }`}
    >
      {/* DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-0 h-[440px] w-[440px] rounded-full border border-[#C6AA7D]/15" />
      <div className="pointer-events-none absolute -right-28 top-32 -z-0 h-[330px] w-[330px] rounded-full border border-[#C6AA7D]/15" />

      {/* MAIN CONTENT */}
      <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:py-20">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className={`mb-9 flex items-center justify-between sm:mb-12 ${
            isArabic ? "flex-row-reverse" : ""
          }`}
        >
          <div
            className={`flex items-center gap-3 ${
              isArabic ? "flex-row-reverse" : ""
            }`}
          >
            <span className="h-px w-9 bg-[#AE9165]" />

            <span
              className={`text-[10px] font-semibold text-[#987D57] ${
                isArabic ? "" : "tracking-[0.28em]"
              }`}
            >
              {isArabic ? "تجربة فالكون" : "THE FALCON EXPERIENCE"}
            </span>
          </div>

          <span
            className={`hidden text-[10px] text-[#9B9489] sm:block ${
              isArabic ? "" : "tracking-[0.2em]"
            }`}
          >
            {isArabic ? "العناية والجمال والاسترخاء" : "GROOMING & WELLNESS"}
          </span>
        </motion.div>

        {/* INTRODUCTION */}
        <div
          className={`mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end ${
            isArabic ? "sm:flex-row-reverse" : ""
          }`}
        >
          <h2
            className={`text-4xl leading-tight text-[#242321] sm:text-5xl ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "font-[var(--font-serif)] tracking-[-0.03em]"
            }`}
          >
            {isArabic ? "صُممت لتناسبك." : "Designed Around You."}
          </h2>

          <p
            className={`max-w-sm text-sm leading-6 text-[#81796F] ${
              isArabic ? "leading-[2]" : ""
            }`}
          >
            {isArabic
              ? "اكتشف خدماتنا واختر الفئة المناسبة لك للتعرف على العلاجات وتجارب العناية المتاحة."
              : "Explore our services. Select a category to discover the treatments and experiences available."}
          </p>
        </div>

        {/* SERVICE GRID */}
        <div className="grid auto-rows-[300px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[340px] lg:grid-cols-3">
          {services.map((service, index) => {
            const isActive = activeService === service.id;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.08,
                  ease,
                }}
                onMouseEnter={() => setActiveService(service.id)}
                onMouseLeave={() => setActiveService(null)}
                className={`group relative isolate overflow-hidden rounded-[20px] bg-[#242321] ${
                  service.size === "large" ? "lg:col-span-2" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt={service.alt[language]}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5 transition-colors duration-500 group-hover:from-black/95 group-hover:via-black/55" />

                <div className="absolute inset-0 rounded-[16px] border border-white/0 transition-all duration-500 group-hover:inset-3 group-hover:border-[#C6AA7D]/60" />

                {/* CARD NUMBER AND ICON */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                  <span
                    dir="ltr"
                    className="text-[10px] font-medium tracking-[0.25em] text-white/70"
                  >
                    {service.number}
                  </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:border-[#C6AA7D] group-hover:bg-[#C6AA7D] group-hover:text-[#242321]">
  {isArabic ? (
    <ArrowUpLeft size={18} strokeWidth={1.5} />
  ) : (
    <ArrowUpRight size={18} strokeWidth={1.5} />
  )}
</span>
                </div>

                {/* CARD CONTENT */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 sm:p-7 ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`mb-3 h-px w-10 bg-[#C6AA7D] transition-all duration-500 group-hover:w-16 ${
                      isArabic ? "mr-0" : "ml-0"
                    }`}
                  />

                  <p
                    className={`mb-2 text-[9px] text-[#D8C29F] ${
                      isArabic ? "" : "uppercase tracking-[0.25em]"
                    }`}
                  >
                    {service.subtitle[language]}
                  </p>

                  <h3
                    className={`text-3xl leading-tight text-white sm:text-4xl ${
                      isArabic
                        ? "font-[var(--font-arabic)]"
                        : "font-[var(--font-serif)]"
                    }`}
                  >
                    {service.title[language]}
                  </h3>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: 12 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: 10 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`mt-3 max-w-lg text-xs leading-6 text-white/75 ${
                            isArabic ? "leading-[2]" : ""
                          }`}
                        >
                          {service.description[language]}
                        </p>

                        <div
                          className={`mt-4 flex flex-wrap gap-2 ${
                            isArabic ? "justify-start" : "justify-start"
                          }`}
                        >
                          {service.items.slice(0, 4).map((item) => (
                            <span
                              key={item.en}
                              className={`rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[9px] text-white/85 backdrop-blur-sm ${
                                isArabic ? "leading-[1.8]" : ""
                              }`}
                            >
                              {item[language]}
                            </span>
                          ))}

                          {service.items.length > 4 && (
                            <span className="rounded-full border border-[#C6AA7D]/60 px-3 py-1.5 text-[9px] text-[#E4C99B]">
                              {isArabic
                                ? `+${service.items.length - 4} المزيد`
                                : `+${service.items.length - 4} more`}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveService(isActive ? null : service.id)
                    }
                    aria-expanded={isActive}
                    className={`mt-5 inline-flex items-center gap-3 text-[9px] font-semibold text-[#E4C99B] ${
                      isArabic ? "" : "uppercase tracking-[0.22em]"
                    }`}
                  >
                    {isArabic
                      ? isActive
                        ? "إغلاق التفاصيل"
                        : "اكتشف الخدمة"
                      : isActive
                        ? "Close Details"
                        : "Explore Service"}

                  <span className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-1">
  {isArabic ? (
    <ArrowLeft size={16} strokeWidth={1.6} />
  ) : (
    <ArrowRight size={16} strokeWidth={1.6} />
  )}
</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
