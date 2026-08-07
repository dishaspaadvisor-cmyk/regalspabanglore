"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { galleryImages } from "@/data/sitedata";

export default function GalleryCard({ images = galleryImages }) {
    const [active, setActive] = useState(0);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();

        window.addEventListener("resize", handleResize);

        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => {
            clearInterval(interval);
            window.removeEventListener("resize", handleResize);
        };
    }, [images.length]);

    return (
        <>
            <section className="overflow-hidden bg-white py-0 md:py-0">

                <section className="py-16 text-center">
                    <h1 className="text-4xl text-[#e9b832] font-bold md:text-5xl">
                        Our Gallery
                    </h1>

                    <p className="mx-auto mt-5 max-w-3xl text-gray-600">
                        Explore our premium spa interiors, luxury massage rooms,
                        wellness therapies, and relaxing ambience.
                    </p>
                </section>

                <div className="mx-auto max-w-7xl px-4">
                    <div className="relative h-[260px] sm:h-[320px] md:h-[420px] lg:h-[500px] xl:h-[560px] overflow-hidden">
                        {images.map((item, index) => {
                            const offset = (index - active + images.length) % images.length;

                            let position = offset;

                            if (position > images.length / 2) {
                                position -= images.length;
                            }

                            const isCenter = position === 0;

                            const translate = isMobile
                                ? position * 170
                                : position * 380;

                            return (
                                <div
                                    key={item.id}
                                    className="absolute left-1/2 top-1/2 transition-all duration-700 ease-in-out"
                                    style={{
                                        transform: `translate(-50%, -50%) translateX(${translate}px) scale(${isCenter ? 1.08 : 0.82
                                            })`,
                                        opacity: Math.abs(position) > 2 ? 0 : 1,
                                        zIndex: isCenter ? 20 : 10 - Math.abs(position),
                                    }}
                                >
                                    <div
                                        className={`overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 ${isCenter
                                            ? "w-[260px] h-[195px] sm:w-[320px] sm:h-[240px] md:w-[420px] md:h-[315px] lg:w-[500px] lg:h-[375px] xl:w-[560px] xl:h-[420px]"
                                            : "w-[220px] h-[165px] sm:w-[260px] sm:h-[195px] md:w-[340px] md:h-[255px] lg:w-[420px] lg:h-[315px] xl:w-[470px] xl:h-[352px]"
                                            }`}
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.alt}
                                            title={item.title}
                                            width={560}
                                            height={420}
                                            priority={isCenter}
                                            onClick={() => setSelectedImage(item)}
                                            className="h-full w-full cursor-pointer object-cover transition-transform duration-500 hover:scale-105"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Dots */}
                    <div className="mt-8 flex justify-center gap-3">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActive(index)}
                                className={`rounded-full transition-all duration-300 ${active === index
                                    ? "h-3 w-8 bg-pink-600"
                                    : "h-3 w-3 bg-gray-300"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-5 top-5 rounded-full bg-white p-2 shadow-lg"
                    >
                        <X size={26} className="text-black" />
                    </button>

                    <div
                        className="relative h-[80vh] w-full max-w-5xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage.image}
                            alt={selectedImage.alt}
                            fill
                            priority
                            className="rounded-xl object-contain"
                        />
                    </div>
                </div>
            )}
        </>
    );
}