import Hero from "@/components/Hero";

import Link from "next/link";
import About from "./about/page";

import ContactCard from "@/components/ContactCard";
import GoogleReviews from "@/components/GoogleReviews";
import { offers, reviews } from "@/data/sitedata";
import FAQSection from "@/components/FAQSection";
import GalleryCard from "@/components/GalleryCard";
import { galleryImages } from "@/data/sitedata";
import ServicesSection from "@/components/ServiceCard";
import { services } from "@/data/sitedata";
import OfferCard from "@/components/OfferCard";


export default function Home() {
  return (
    <>
      <Hero />

     <ServicesSection services={services} />

      <About />
            {/* Offers */}
      <section className="bg-gradient-to-b from-[#faf8f5] to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OfferCard offers={offers} mobileSlider />
        </div>
      </section>


      <GalleryCard images={galleryImages} />


      <ContactCard />

      {/* Google Reviews */}
      <FAQSection />
      <GoogleReviews reviews={reviews} />

    </>
  );
}