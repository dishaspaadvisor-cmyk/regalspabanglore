"use client";

import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/data/sitedata";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-4">

      {/* Call Button */}
      <a
        href={`tel:${contact.phone}`}
        aria-label="Call Now"
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#e9b832] text-white shadow-2xl animate-float"
      >
        {/* Ripple */}
        <span className="absolute inset-0 rounded-full bg-[#e9b832] animate-ripple"></span>

        {/* Icon */}
        <span className="relative flex items-center justify-center">
          <Phone className="animate-shake h-8 w-8" />
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl animate-float"
      >
        {/* Ripple */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ripple"></span>

        {/* Icon */}
        <span className="relative flex items-center justify-center">
          <FaWhatsapp className="animate-shake text-4xl" />
        </span>
      </a>

    </div>
  );
}