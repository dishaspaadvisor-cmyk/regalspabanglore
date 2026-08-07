"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import { contact } from "@/data/sitedata";
import { FaWhatsapp } from "react-icons/fa";

function Card({ offer, number }) {
    return (
        <article className="group mx-auto flex w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[430px] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
            {/* Header */}
            <div className={`${offer.color} relative p-4 sm:p-5 lg:p-6`}>
                <div className="flex justify-center overflow-hidden rounded-2xl bg-white">
                    <Image
                        src={offer.image}
                        alt={offer.title}
                        title={offer.title}
                        width={320}
                        height={450}
                        priority={number === 1}
                        className="h-auto w-full max-w-[220px] sm:max-w-[260px] md:max-w-[300px] lg:max-w-[330px] object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex-1" />

                <div className="my-5 border-t border-gray-200" />

                <div className="grid grid-cols-2 gap-3">
                    <a
                        href={`tel:${contact.phone}`}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#e9b832] py-3 font-semibold text-white transition hover:bg-[#16304d]"
                    >
                        <Phone size={18} />
                        Call
                    </a>

                    <a
                        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                            `Hello, I'm interested in the ${offer.title} offer.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-semibold text-white transition hover:bg-[#1DA851]"
                    >
                        <FaWhatsapp size={18} />
                        WhatsApp
                    </a>
                </div>
            </div>
        </article>
    );
}
export default function OfferCard({
    offers,
    slider = false,
    mobileSlider = false,
}) {
    if (slider) {
        return (
            <Swiper
                modules={[EffectCoverflow, Autoplay]}
                effect="coverflow"
                centeredSlides
                grabCursor
                slidesPerView={1.15}
                spaceBetween={20}
                speed={700}
                loop={offers.length > 3}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 120,
                    modifier: 1,
                    scale: 0.92,
                    slideShadows: false,
                }}
            >
                {offers.map((offer, index) => (
                    <SwiperSlide key={offer.id}>
                        <Card offer={offer} number={index + 1} />
                    </SwiperSlide>
                ))}
            </Swiper>
        );
    }

    return (
        < >
            <div className="mb-14 text-center">
                <h2 className="text-4xl font-bold text-[#e9b832]">
                    Exclusive Spa Offers
                </h2>
                <p className="mt-4 text-gray-600">
                    Choose your favorite offer and book instantly.
                </p>
            </div>

            {mobileSlider ? (
                <>
                    <div className="block md:hidden">
                        <OfferCard offers={offers} slider />
                    </div>

                    <div className="hidden md:grid grid-cols-2 xl:grid-cols-3 gap-8">
                        {offers.map((offer, index) => (
                            <Card key={offer.id} offer={offer} number={index + 1} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {offers.map((offer, index) => (
                        <Card key={offer.id} offer={offer} number={index + 1} />
                    ))}
                </div>
            )}
        </>
    );
}