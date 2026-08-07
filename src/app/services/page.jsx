import ServicesSection from "@/components/ServiceCard";
import { services } from "@/data/sitedata";
import { Phone, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Luxury Spa Services in Banaswadi, Bangalore | Thai & Body Massage | Regal Spa",
  description:
    "Experience premium spa services in Banaswadi, Bangalore. Regal Spa offers Thai massage, Swedish massage, deep tissue massage, aroma therapy, couples spa, body massage, and luxury wellness treatments near Ram Murthy Nagar & OMBR Layout.",
  keywords: [
    "spa near me",
    "spa in Banaswadi",
    "spa in Bangalore",
    "massage spa near me",
    "body massage near me",
    "Thai massage Bangalore",
    "Thai spa Banaswadi",
    "deep tissue massage",
    "Swedish massage",
    "aroma therapy",
    "body spa",
    "massage centre Banaswadi",
    "wellness spa",
    "luxury spa Bangalore",
    "couples spa",
    "spa near Ram Murthy Nagar",
    "spa near OMBR Layout",
    "massage therapy",
    "best spa Bangalore",
    "body massage Bangalore",
  ],
};

export default function ServicesPage() {
  return (
    <main className="bg-white">



      {/* SEO Content */}

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">

          <h2 className="text-4xl font-bold text-center text-gray-900">
            Best Massage Spa in Banaswadi, Bangalore
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Regal Spa is one of the leading luxury spa and wellness centres
            in Banaswadi, Bangalore, offering a wide range of professional
            massage therapies designed to relax your body, reduce stress,
            and improve overall well-being. Whether you are looking for a
            spa near you, a body massage, Thai massage, deep tissue
            massage, Swedish massage, aroma therapy, or a luxurious couples
            spa experience, our trained therapists deliver personalized
            treatments for every guest.
          </p>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Conveniently located at <strong>701/703, 1st Floor, KVS Vinayaka
            Building, Ram Murthy Nagar Main Road, OMBR Layout, Opp. Bharat
            Petrol Pump, Banaswadi, Bengaluru, Karnataka 560043</strong>,
            we proudly serve guests from Ram Murthy Nagar, Kasturi Nagar,
            Horamavu, KR Puram, Kalyan Nagar, Indiranagar, OMBR Layout,
            and surrounding areas.
          </p>

        </div>
      </section>

      {/* Services */}

      <ServicesSection services={services} />

    </main>
  );
}