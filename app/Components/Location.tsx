
"use client";

import { MapPin, Navigation, ArrowUpRight } from "lucide-react";

export default function LocationSection() {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4694.966489068572!2d54.614255876293306!3d24.353013978263903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e37e7247fc7ab%3A0x734aac2638bf5577!2sFalcon%20gulf%20men%20salon%26%20spa!5e1!3m2!1sen!2sin!4v1798643460066!5m2!1sen!2sin";

  const directionsUrl =
    "https://maps.app.goo.gl/Gzmak8L5rdJNCGPx5";

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-[#11100F] px-4 py-16 text-[#F8F5F0] sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* SECTION HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#C6AA7D]">
              VISIT FALCON
            </span>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">
              Find Our Salon
            </h2>

            <p className="mt-3 max-w-xl text-base leading-7 text-[#A9A096]">
              Your next grooming experience is closer than you think.
              Visit us and experience professional care at Falcon.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#C6AA7D] px-6 py-3 font-semibold text-[#171512] transition-all duration-300 hover:bg-[#D7BD96]"
          >
            <Navigation size={17} />
            Get Directions
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* MAP + LOCATION DETAILS */}
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#191816] lg:grid-cols-[1fr_340px]">
          {/* GOOGLE MAP */}
          <div className="relative min-h-[350px] sm:min-h-[450px]">
            <iframe
              src={mapUrl}
              title="Falcon Gulf Men Salon & Spa Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full min-h-[350px] w-full sm:min-h-[450px]"
            />
          </div>

          {/* LOCATION INFORMATION */}
          <div className="flex flex-col justify-between gap-8 border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6AA7D]/30 bg-[#C6AA7D]/10 text-[#C6AA7D]">
                <MapPin size={22} />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6AA7D]">
                OUR LOCATION
              </span>

              <h3 className="mt-3 font-serif text-2xl">
                Falcon Gulf Men Salon & Spa
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#A9A096]">
                Abu Dhabi, United Arab Emirates
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="mb-4 text-sm leading-6 text-[#A9A096]">
                Find us on Google Maps and plan your visit with ease.
              </p>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6AA7D] transition-colors hover:text-white"
              >
                Open in Google Maps
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
