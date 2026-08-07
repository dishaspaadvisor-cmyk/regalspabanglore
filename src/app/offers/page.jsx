"use client";

import OfferCard from "@/components/OfferCard";
import { offers } from "@/data/sitedata";

export default function OffersPage() {
  return (
    <section className="bg-gradient-to-b from-[#faf8f5] to-white py-20">
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">

          <h2 className="text-4xl font-bold text-gray-900">
            Best Spa Packages & Massage Offers in Bangalore
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Regal Spa brings you premium wellness experiences with exclusive
            discounts on body massage, Thai massage, couples spa, Swedish
            massage, deep tissue massage, aroma therapy, and luxury spa
            packages. Our offers are designed to help you relax while enjoying
            professional massage treatments at exceptional value.
          </p>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Conveniently located at <strong>701/703, 1st Floor, KVS Vinayaka
              Building, Ram Murthy Nagar Main Road, OMBR Layout, Opp. Bharat
              Petrol Pump, Banaswadi, Bengaluru, Karnataka 560043</strong>,
            Regal Spa serves guests from Ram Murthy Nagar, Kasturi Nagar,
            Horamavu, KR Puram, Indiranagar, Kalyan Nagar, OMBR Layout, and
            nearby areas.
          </p>

        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4">

        <OfferCard offers={offers} mobileSlider />
      </div>
    </section>
  );
}