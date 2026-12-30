
"use client";

export default function WhatsAppButton() {
  const phoneNumber = "971585877668";

  const message = encodeURIComponent(
    "Hello Falcon Salon, I would like to know more about your services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Falcon Salon on WhatsApp"
      className="
        fixed bottom-5 right-5 z-[9999]
        flex h-14 w-14 items-center justify-center
        rounded-full
        border border-[#C6AA7D]/60
        bg-[#191816] text-[#C6AA7D]
        shadow-[0_4px_25px_rgba(198,170,125,0.18)]
        transition-all duration-300 ease-out
        hover:scale-110
        hover:border-[#C6AA7D]
        hover:bg-[#C6AA7D]
        hover:text-[#171512]
        hover:shadow-[0_8px_30px_rgba(198,170,125,0.3)]
        sm:bottom-7 sm:right-7 sm:h-16 sm:w-16
      "
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-current sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <path d="M16.01 3C8.84 3 3 8.83 3 16c0 2.3.6 4.56 1.74 6.55L3 29l6.62-1.73A13 13 0 1 0 16.01 3Zm0 23.77c-1.98 0-3.92-.53-5.62-1.53l-.4-.24-3.93 1.03 1.05-3.83-.26-.42A10.72 10.72 0 1 1 16 26.77Zm5.89-8.04c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.48 4.83.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.91-.78 2.18-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
