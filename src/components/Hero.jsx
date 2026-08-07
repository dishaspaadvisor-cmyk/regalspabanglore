"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { slides } from "@/data/sitedata";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">

      {/* ---------- Desktop Image Slider ---------- */}

      <div className="absolute inset-0 hidden lg:block">
        {slides.map((slide, index) => (
          <Image
            key={index}
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-top transition-opacity duration-1000 ${current === index ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
      </div>

      {/* ---------- Mobile Video ---------- */}

      <video
        className="absolute inset-0 h-full w-full object-cover lg:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/video/Regal spa O.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}



      {/* Content */}

      <div className="absolute bottom-8 left-0 right-0 z-10">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl text-white">

            <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl transition-all duration-700">
              {slides[current].title}
            </h1>

            <div className="mt-8 flex flex-row flex-wrap gap-4">

              {/* WhatsApp */}
              <Link
                href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(
                  `Hello, I'm interested in ${slides[current].title}.`
                )}`}
                target="_blank"
                className="flex items-center justify-center rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white transition hover:bg-[#1DA851]"
              >
                WhatsApp
              </Link>

              {/* Call */}
              <Link
                href="tel:+919876543210"
                className="flex items-center justify-center rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Call Now
              </Link>

            </div>

          </div>

        </div>
      </div>

      {/* Slider Dots (Desktop Only) */}

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 gap-3 lg:flex">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition-all ${current === index
              ? "bg-pink-500 w-8"
              : "bg-white/50"
              }`}
          />
        ))}
      </div>

    </section>
  );
}