
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [arabic, setArabic] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        ".hero-image",
        { scale: 1.15, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2 }
      )
        .fromTo(
          ".hero-logo",
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=1"
        )
        .fromTo(
          ".hero-content > *",
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.2 },
          "-=0.5"
        )
        .fromTo(
          ".hero-social",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.3"
        );

      gsap.to(".floating-glow", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={heroRef}
      dir={arabic ? "rtl" : "ltr"}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#11100e] text-white"
    >
      {/* Background Image */}
      <div
        className="hero-image absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2400&q=90')",
        }}
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/70" />

      <div className="floating-glow pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c5a477]/10 blur-[120px]" />

      {/* Header */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-7 py-7 md:px-16 md:py-10">
        <div className="hero-logo">
          <h2 className="text-xl font-semibold tracking-[0.25em]">
            FALCON<span className="text-[#c5a477]">.</span>
          </h2>

          <p className="mt-1 text-[8px] tracking-[0.55em] text-[#d5b88d]">
            SALON & BEAUTY
          </p>
        </div>

        <button
          onClick={() => setArabic(!arabic)}
          className="border border-white/40 px-4 py-2 text-xs tracking-widest transition hover:border-[#c5a477] hover:text-[#d5b88d]"
        >
          {arabic ? "ENGLISH" : "العربية"}
        </button>
      </header>

      {/* Hero Content */}
      <section className="hero-content relative z-10 mx-auto w-full max-w-5xl px-6 pt-20 text-center">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#c5a477]" />

          <span className="text-[10px] tracking-[0.4em] text-[#e0c49b] md:text-xs">
            {arabic
              ? "تجربة جمال فاخرة"
              : "A LUXURY BEAUTY EXPERIENCE"}
          </span>

          <span className="h-px w-10 bg-[#c5a477]" />
        </div>

        <h1 className="font-serif text-6xl font-light leading-tight tracking-tight sm:text-7xl md:text-9xl">
          <span className="block">
            {arabic ? "قريباً" : "COMING"}
          </span>

          <span className="mt-1 block italic text-[#d5b88d]">
            {arabic ? "بكل أناقة" : "SOON."}
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-lg text-sm leading-8 text-white/75 md:text-base">
          {arabic
            ? "وجهة جديدة للجمال والأناقة والعناية الذاتية في دبي."
            : "A new destination for beauty, elegance and self-care is arriving in Dubai."}
        </p>

        <div className="mt-12 inline-flex items-center gap-3 border border-[#c5a477]/60 bg-black/20 px-7 py-4 backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#d5b88d]" />

          <span className="text-[10px] tracking-[0.3em] text-[#e5c9a0]">
            {arabic ? "ترقبوا الافتتاح" : "STAY TUNED"}
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="hero-social absolute bottom-7 left-0 right-0 z-20 flex items-center justify-between px-7 md:px-16">
        <span className="text-[9px] tracking-[0.25em] text-white/60">
          DUBAI · UAE
        </span>

        <div className="flex items-center gap-5">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/70 transition hover:text-[#d5b88d]"
          >
            <FaInstagram size={18} />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/70 transition hover:text-[#d5b88d]"
          >
            <FaFacebookF size={17} />
          </a>
        </div>
      </footer>
    </main>
  );
}
