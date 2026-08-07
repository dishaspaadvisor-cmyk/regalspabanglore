"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/data/sitedata";

function ServiceItem({ service }) {
  return (
    <article className="group mx-auto flex h-full w-full max-w-[500px] flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}
      <div className="relative h-[350px] md:h-[420px] lg:h-[480px] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width:768px)100vw,(max-width:1024px)50vw,33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="mb-3 text-2xl font-bold text-gray-900 transition-colors group-hover:text-amber-600">
          {service.title}
        </h2>

        <p className="flex-1 leading-7 text-gray-600">
          {service.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={`tel:${contact.phone}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#e9b832] px-4 py-3 font-semibold text-white transition hover:bg-amber-600"
          >
            <Phone size={18} />
            Call
          </a>

          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
              `Hello, I'm interested in ${service.title}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white transition hover:bg-[#1DA851]"
          >
            <FaWhatsapp size={18} />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ServicesSection({
  services,
  title = "Premium Spa & Massage Services",
  subtitle = "Our Services",
  description = "Experience complete relaxation with our luxurious massage therapies, performed by professional therapists in a peaceful and luxurious environment.",
}) {
  return (
    <section className="bg-gradient-to-b from-[#faf7f2] via-white to-[#faf7f2] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[5px] text-[#e9b832]">
            {subtitle}
          </span>

          <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-5xl">
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-gray-600">
            {description}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}