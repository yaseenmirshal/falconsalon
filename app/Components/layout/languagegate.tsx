
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type Language = "en" | "ar";

export default function LanguageGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSelector, setShowSelector] = useState(true);

  
const chooseLanguage = (language: Language) => {
  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  // Reset website position to the Hero section
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });

  setShowSelector(false);
};


  return (
    <>
      {children}

      <AnimatePresence>
        {showSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-[400px] rounded-2xl border border-[#C6AA7D]/30 bg-[#191816] px-6 py-9 text-center sm:px-9 sm:py-10"
            >
              {/* Falcon Branding */}
              <p className="mb-6 text-xs font-medium tracking-[0.3em] text-[#C6AA7D] sm:text-sm">
                FALCON MEN&apos;S SALON
              </p>

              {/* Heading */}
              <h2 className="font-[var(--font-serif)] text-4xl text-[#F8F5F0] sm:text-5xl">
                Welcome
              </h2>

              <p className="mt-3 text-base text-[#B9B0A5] sm:text-lg">
                Choose your language
              </p>

              {/* Arabic Heading */}
              <p
                dir="rtl"
                className="mt-3 font-[var(--font-arabic)] text-3xl leading-relaxed text-[#C6AA7D] sm:text-4xl"
              >
                اختر لغتك
              </p>

              {/* Language Options */}
              <div className="mt-8 grid gap-3">
                <button
                  type="button"
                  onClick={() => chooseLanguage("en")}
                  className="group flex min-h-[62px] items-center justify-between rounded-lg bg-[#C6AA7D] px-5 text-lg font-semibold text-[#171512] transition hover:bg-[#E0C69C] sm:text-base"
                >
                  <span>English</span>
                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.7}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <button
                  type="button"
                  dir="rtl"
                  onClick={() => chooseLanguage("ar")}
                  className="group flex min-h-[66px] items-center justify-between rounded-lg border border-[#C6AA7D]/50 px-5 text-[#F8F5F0] transition hover:bg-[#C6AA7D]/10"
                >
                  <span className="font-[var(--font-arabic)] text-2xl sm:text-xl">
                    العربية
                  </span>

                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.7}
                    className="rotate-[-90deg] text-[#C6AA7D]"
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
