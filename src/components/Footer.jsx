"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

import {
  contact,
  quickLinks,
  footerServices,
} from "@/data/sitedata";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & About */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src={contact.logo}
                alt="Regal Spa Logo"
                width={180}
                height={60}
                priority
                className="mb-5 h-auto w-auto"
              />
            </Link>

            <p className="text-sm leading-7 text-gray-400">
              {contact.description}
            </p>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#c89b3c]"
                />
                <span>{contact.address}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-[#c89b3c]"
                />
                <a
                  href={`tel:${contact.phone}`}
                  className="hover:text-[#c89b3c]"
                >
                  {contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-[#c89b3c]"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#c89b3c]"
                >
                  {contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock
                  size={18}
                  className="text-[#c89b3c]"
                />
                <span>{contact.hours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#c89b3c]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {footerServices.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="transition hover:text-[#c89b3c]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-white">
              Follow Us
            </h3>

            <p className="mb-6 text-sm leading-7 text-gray-400">
              Follow Regal Spa on social media for exclusive offers,
              wellness tips, and the latest spa updates.
            </p>

            <div className="flex gap-4 ">
              <Link
                href={contact.social.facebook}
                target="_blank"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 transition hover:bg-blue-600"
              >
                <FaFacebookF />
              </Link>

              <Link
                href={contact.social.instagram}
                target="_blank"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 transition hover:bg-pink-600"
              >
                <FaInstagram />
              </Link>

              <Link
                href={contact.social.whatsapp}
                target="_blank"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 transition hover:bg-green-600"
              >
                <FaWhatsapp />
              </Link>

              <Link
                href={contact.social.youtube}
                target="_blank"
                aria-label="YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 transition hover:bg-red-600"
              >
                <FaYoutube />
              </Link>
            </div>

            {/* CTA */}
            <div className="mt-8 rounded-xl border bg-amber-100 p-5">
              <h4 className="mb-2 text-lg font-semibold text-black">
                Book Your Appointment
              </h4>

              <p className="mb-4 text-sm text-gray-400">
                Call or WhatsApp us now for instant booking.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${contact.phone}`}
                  className="rounded-lg bg-[#c89b3c] px-4 py-3 text-center font-semibold text-black transition hover:bg-[#d8ad52]"
                >
                  Call Now
                </a>

                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  className="rounded-lg border bg-green-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-[#c89b3c] hover:text-black"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-amber-400 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Regal Spa. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <Link
                href="/privacy"
                className="transition hover:text-[#c89b3c]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/"
                className="transition hover:text-[#c89b3c]"
              >
                Terms & Conditions
              </Link>

              <Link
                href="/contact"
                className="transition hover:text-[#c89b3c]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}