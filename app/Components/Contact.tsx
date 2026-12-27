
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Check,
} from "lucide-react";

const WHATSAPP_NUMBER = "971585877664";

const services = [
  { en: "Hair & Beard", ar: "الشعر واللحية" },
  { en: "Facial Treatments", ar: "علاجات الوجه" },
  { en: "Hydra Facial", ar: "الهيدرا فيشل" },
  { en: "Kids", ar: "خدمات الأطفال" },
  { en: "Brazilian Keratin", ar: "الكيراتين البرازيلي" },
  { en: "Nail Care", ar: "العناية بالأظافر" },
  { en: "Massage Therapy", ar: "جلسات المساج" },
  { en: "Monthly Massage", ar: "باقات المساج الشهرية" },
  { en: "Waxing", ar: "إزالة الشعر بالشمع" },
  { en: "Shaving", ar: "الحلاقة" },
  { en: "Spa & Bath Rituals", ar: "السبا والحمام" },
  { en: "Signature Packages", ar: "الباقات المميزة" },
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  // LANGUAGE
  const [language, setLanguage] = useState<"en" | "ar">("en");

  // DATE
  const [today, setToday] = useState("");

  // FORM STATES
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const isArabic = language === "ar";

  // DETECT LANGUAGE CHANGES FROM NAVBAR
  useEffect(() => {
    const updateLanguage = () => {
      const currentLanguage =
        document.documentElement.lang === "ar" ? "ar" : "en";

      setLanguage(currentLanguage);
    };

    // Read the current language asynchronously.
    const timeoutId = window.setTimeout(updateLanguage, 0);

    // Observe future language changes.
    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => {
      window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  // GET TODAY'S DATE IN THE BROWSER
  // This avoids Next.js blocking-prerender-current-time-client errors.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const localDate = new Date();

      const year = localDate.getFullYear();
      const month = String(localDate.getMonth() + 1).padStart(2, "0");
      const day = String(localDate.getDate()).padStart(2, "0");

      setToday(`${year}-${month}-${day}`);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  // TOGGLE SERVICE SELECTION
  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  // WHATSAPP BOOKING SUBMISSION
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedServices.length === 0) return;

    const selectedServiceNames = selectedServices.map((id) => {
      const service = services.find((item) => item.en === id);
      return isArabic ? service?.ar ?? id : id;
    });

    const bookingMessage = isArabic
      ? [
          "مرحباً فريق صالون فالكون للتجميل!",
          "",
          "أرغب في طلب حجز موعد.",
          "",
          `الاسم: ${name}`,
          `رقم الهاتف: ${phone}`,
          `التاريخ: ${date}`,
          `الوقت المفضل: ${time}`,
          `الخدمات: ${selectedServiceNames.join("، ")}`,
          message ? `رسالة إضافية: ${message}` : "",
          "",
          "يرجى تأكيد توفر الموعد. شكراً لكم!",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "Hello Falcon Beauty Lounge!",
          "",
          "I would like to request an appointment.",
          "",
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Date: ${date}`,
          `Preferred Time: ${time}`,
          `Services: ${selectedServiceNames.join(", ")}`,
          message ? `Additional Message: ${message}` : "",
          "",
          "Please confirm the appointment availability. Thank you!",
        ]
          .filter(Boolean)
          .join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      bookingMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[#E9E3D9] bg-[#FAF9F6] px-4 text-sm text-[#242321] outline-none transition placeholder:text-[#A59C90] focus:border-[#B69A70] focus:bg-white";

  return (
    <section
      id="contact"
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative overflow-hidden bg-[#F8F6F2] px-5 py-16 text-[#242321] sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${
        isArabic ? "font-[var(--font-arabic)]" : "font-[var(--font-sans)]"
      }`}
    >
      <div className="mx-auto max-w-[1500px]">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
          className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A58A62] sm:text-xs">
              <span className="h-px w-7 bg-[#B69A70]" />
              {isArabic ? "تواصل معنا" : "GET IN TOUCH"}
            </span>

            <h2
              className={`text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "font-[var(--font-serif)]"
              }`}
            >
              {isArabic ? (
                <>
                  تبدأ تجربة
                  <br className="hidden sm:block" /> العناية بك من هنا.
                </>
              ) : (
                <>
                  Your Next Grooming
                  <br className="hidden sm:block" /> Experience Starts Here.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#777168] sm:text-start">
            {isArabic
              ? "احجز زيارتك مع فريقنا. اختر الخدمة والتاريخ والوقت المناسب لك، وأرسل طلبك عبر واتساب."
              : "Book your visit with our team. Choose your preferred service, date and time, and send us your request through WhatsApp."}
          </p>
        </motion.div>

        {/* MAIN LAYOUT */}
        <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-6">

          {/* BOOKING FORM */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease }}
            className="rounded-2xl border border-[#EAE4DA] bg-white p-5 shadow-[0_12px_45px_rgba(36,35,33,0.035)] sm:p-7 lg:p-9"
          >
            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A62]">
                  {isArabic ? "المواعيد" : "APPOINTMENT"}
                </span>

                <h3
                  className={`mt-1 text-2xl sm:text-3xl ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "font-[var(--font-serif)]"
                  }`}
                >
                  {isArabic ? "احجز موعدك" : "Book an Appointment"}
                </h3>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F0E9] text-[#A58A62]">
                <CalendarDays size={20} strokeWidth={1.5} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* PERSONAL DETAILS */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-[#555047]">
                  {isArabic ? "الاسم *" : "Your Name *"}

                  <input
                    required
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      isArabic ? "أدخل اسمك" : "Enter your name"
                    }
                    className={inputClass}
                  />
                </label>

                <label className="block text-xs font-semibold text-[#555047]">
                  {isArabic ? "رقم الهاتف *" : "Phone Number *"}

                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={
                      isArabic ? "أدخل رقم هاتفك" : "Enter your phone number"
                    }
                    className={inputClass}
                  />
                </label>
              </div>

              {/* DATE AND TIME */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-[#555047]">
                  {isArabic ? "التاريخ المفضل *" : "Preferred Date *"}

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-[#A58A62]"
                    />

                    <input
                      required
                      type="date"
                      min={today || undefined}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`${inputClass} pe-11`}
                    />
                  </div>
                </label>

                <label className="block text-xs font-semibold text-[#555047]">
                  {isArabic ? "الوقت المفضل *" : "Preferred Time *"}

                  <div className="relative">
                    <Clock3
                      size={17}
                      className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-[#A58A62]"
                    />

                    <select
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className={`${inputClass} appearance-none pe-11`}
                    >
                      <option value="">
                        {isArabic ? "اختر الوقت" : "Select a time"}
                      </option>

                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>
              </div>

              {/* SERVICE SELECTION */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-[#555047]">
                    {isArabic ? "اختر خدماتك *" : "Select Your Services *"}
                  </label>

                  <span className="text-[11px] text-[#9A9185]">
                    {selectedServices.length}{" "}
                    {isArabic ? "محدد" : "selected"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {services.map((service) => {
                    const isSelected = selectedServices.includes(service.en);

                    return (
                      <button
                        key={service.en}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service.en)}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs transition-all duration-200 sm:px-4 ${
                          isSelected
                            ? "border-[#B69A70] bg-[#B69A70] text-white"
                            : "border-[#E9E3D9] bg-white text-[#625D54] hover:border-[#B69A70] hover:bg-[#F9F6F0]"
                        }`}
                      >
                        {isSelected && <Check size={13} />}
                        {isArabic ? service.ar : service.en}
                      </button>
                    );
                  })}
                </div>

                {selectedServices.length === 0 && (
                  <p className="mt-2 text-[11px] text-[#9A9185]">
                    {isArabic
                      ? "اختر خدمة واحدة على الأقل للمتابعة."
                      : "Select at least one service to continue."}
                  </p>
                )}
              </div>

              {/* ADDITIONAL MESSAGE */}
              <label className="block text-xs font-semibold text-[#555047]">
                {isArabic ? "رسالة إضافية " : "Additional Message "}

                <span className="font-normal text-[#A59C90]">
                  {isArabic ? "(اختياري)" : "(Optional)"}
                </span>

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isArabic
                      ? "أي طلبات أو تفاصيل إضافية..."
                      : "Any special requests or details..."
                  }
                  className="mt-2 w-full resize-none rounded-xl border border-[#E9E3D9] bg-[#FAF9F6] px-4 py-3 text-sm text-[#242321] outline-none transition placeholder:text-[#A59C90] focus:border-[#B69A70] focus:bg-white"
                />
              </label>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={selectedServices.length === 0}
                className="group flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#242321] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#A58A62] disabled:cursor-not-allowed"
              >
                <MessageCircle size={18} />

                {isArabic ? "احجز عبر واتساب" : "Book on WhatsApp"}

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              <p className="text-center text-[11px] leading-5 text-[#9A9185]">
                {isArabic
                  ? "لن يتم تأكيد موعدك حتى يرد فريقنا عبر واتساب."
                  : "Your appointment is not confirmed until our team responds on WhatsApp."}
              </p>
            </form>
          </motion.div>

          {/* CONTACT INFORMATION */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="flex flex-col gap-4"
          >

            {/* CONTACT CARD */}
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-5 shadow-[0_12px_45px_rgba(36,35,33,0.035)] sm:p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A62]">
                {isArabic ? "نحن هنا لخدمتك" : "WE'RE HERE FOR YOU"}
              </span>

              <h3
                className={`mt-2 text-3xl leading-tight sm:text-4xl ${
                  isArabic
                    ? "font-[var(--font-arabic)]"
                    : "font-[var(--font-serif)]"
                }`}
              >
                {isArabic ? (
                  <>
                    لنتحدث عن
                    <br />
                    العناية بإطلالتك.
                  </>
                ) : (
                  <>
                    Lets Talk
                    <br />
                    Grooming.
                  </>
                )}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#777168]">
                {isArabic
                  ? "هل لديك سؤال أو تحتاج إلى مساعدة في اختيار الخدمة؟ تواصل مع فريقنا."
                  : "Have a question or need help choosing a service? Get in touch with our team."}
              </p>

              <div className="my-6 h-px bg-[#EEE9E1]" />

              <div className="space-y-5">

                {/* WHATSAPP / PHONE */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F0E9] text-[#A58A62] transition group-hover:bg-[#B69A70] group-hover:text-white">
                    <MessageCircle size={19} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A59C90]">
                      {isArabic ? "واتساب / الهاتف" : "WhatsApp / Phone"}
                    </span>

                    <span
                      dir="ltr"
                      className="mt-1 block text-sm font-semibold text-[#242321]"
                    >
                      +971 58 587 7664
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="ms-auto shrink-0 text-[#A58A62] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                {/* SERVICES */}
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F0E9] text-[#A58A62]">
                    <Scissors size={19} />
                  </span>

                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A59C90]">
                      {isArabic ? "خدماتنا" : "Our Services"}
                    </span>

                    <span className="mt-1 block text-sm font-semibold text-[#242321]">
                      {isArabic ? "العناية والجمال" : "Grooming & Wellness"}
                    </span>
                  </span>
                </div>

                {/* LOCATION */}
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F0E9] text-[#A58A62]">
                    <MapPin size={19} />
                  </span>

                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A59C90]">
                      {isArabic ? "الموقع" : "Location"}
                    </span>

                    <span className="mt-1 block text-sm font-semibold text-[#242321]">
                      {isArabic
                        ? "تواصل معنا لمعرفة الموقع"
                        : "Shakhbout City, Abu Dhabi, UAE"}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* WHATSAPP CTA CARD */}
            <div className="relative overflow-hidden rounded-2xl bg-[#242321] p-5 text-white sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full border border-white/10" />

              <div className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#D2B98F]">
                  <Phone size={19} />
                </span>

                <h4
                  className={`mt-4 text-2xl sm:text-3xl ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "font-[var(--font-serif)]"
                  }`}
                >
                  {isArabic ? "تحتاج إلى إجابة سريعة؟" : "Need a Quick Answer?"}
                </h4>

                <p className="mt-2 max-w-xs text-xs leading-6 text-white/65 sm:text-sm">
                  {isArabic
                    ? "تواصل معنا مباشرة عبر واتساب للاستفسارات والمساعدة في حجز المواعيد."
                    : "Connect with us directly on WhatsApp for enquiries and appointment assistance."}
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E9DFD0] px-5 py-3 text-xs font-semibold text-[#242321] transition hover:bg-white"
                >
                  {isArabic ? "تواصل معنا الآن" : "Contact Us Now"}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
