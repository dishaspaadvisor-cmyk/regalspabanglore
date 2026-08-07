"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { X, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/data/sitedata";

export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    // Show popup after 3 seconds
    timerRef.current = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const closePopup = () => {
    setOpen(false);

    // Show again after 20 seconds
    timerRef.current = setTimeout(() => {
      setOpen(true);
    }, 30000);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

      <div className="relative w-full max-w-md overflow-hidden rounded-[32px] bg-white shadow-2xl animate-popup">

        {/* Close */}
        <button
          onClick={closePopup}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-red-500 shadow-lg transition-all duration-300 hover:rotate-90 hover:scale-110"
        >
          <X size={22} />
        </button>

        {/* Discount Badge */}
        <div className="absolute left-5 top-5 z-20 rounded-full bg-red-600 px-6 py-2 text-sm font-bold text-white shadow-lg">
          25% OFF
        </div>

        {/* Image */}
        <div className="relative h-[290px]">
          <Image
            src="/offers/offers-bg.avif"
            alt="Luxury Spa Offer"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="space-y-5 p-7">

          <span className="text-sm font-bold uppercase tracking-[6px] text-[#e9b832]">
            LIMITED TIME OFFER
          </span>

          <h2 className="text-4xl font-serif text-[#6a432f]">
            Get Flat <span className="font-bold">25% OFF</span>
          </h2>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-2">

            <a
              href={`tel:${contact.phone}`}
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#e9b832] py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#d2a322]"
            >
              <Phone size={22} />
              Call
            </a>

            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                "Hello, I would like to book the 25% OFF spa offer."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#11b340] py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#0d9d38]"
            >
              <FaWhatsapp size={24} />
              WhatsApp
            </a>

          </div>

        </div>

      </div>

      <style jsx>{`
        @keyframes popup {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-popup {
          animation: popup 0.35s ease;
        }
      `}</style>

    </div>
  );
}