import ContactCard from "@/components/ContactCard";

import { Phone, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Regal Spa | Luxury Spa in Banaswadi, Bangalore",
  description:
    "Contact Regal Spa in Banaswadi, Bangalore to book Thai Massage, Swedish Massage, Deep Tissue Massage, Couple Spa, Aroma Therapy, Hot Stone Massage, and premium wellness treatments.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fffdf8] via-[#fdf7ec] to-[#f8efe2] py-24 lg:py-15">
        {/* Background Blur */}
        <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-yellow-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-0">

          <div className="mx-auto max-w-5xl text-center">

            <span className="inline-flex items-center rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-[#e9b832]">
              Luxury Spa in Banaswadi, Bangalore
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Contact <span className="[#e9b832]">Regal Spa</span>
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-600">
              Looking for the best luxury spa in Banaswadi? Contact Regal Spa
              today for premium Thai Massage, Swedish Massage, Deep Tissue
              Massage, Couples Spa, Aroma Therapy, Hot Stone Massage and
              personalized wellness treatments in a peaceful, hygienic
              environment.
            </p>

          </div>

        </div>
      </section>

      {/* Contact Form */}
      <ContactCard />


    </>
  );
}