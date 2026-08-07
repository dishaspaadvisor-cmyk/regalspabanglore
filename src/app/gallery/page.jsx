import GalleryCard from "@/components/GalleryCard";
import { galleryImages } from "@/data/sitedata";
import { Phone, MapPin, MessageCircle } from "lucide-react";

export const metadata = {
  title:
    "Luxury Spa Gallery in Banaswadi, Bangalore | Regal Spa",
  description:
    "Explore Regal Spa's luxury spa gallery in Banaswadi, Bangalore. Experience premium body massage, Thai massage, deep tissue massage, couples spa, aroma therapy, and wellness treatments near Ram Murthy Nagar & OMBR Layout.",
  keywords: [
    "spa near me",
    "spa in Banaswadi",
    "spa in Bangalore",
    "massage spa near me",
    "body massage near me",
    "Thai massage Banaswadi",
    "deep tissue massage",
    "couples spa Bangalore",
    "luxury spa Bangalore",
    "wellness spa",
    "massage center Banaswadi",
    "spa near OMBR Layout",
    "spa near Ram Murthy Nagar",
    "best spa in Bangalore",
    "body spa Bangalore",
    "massage therapy",
    "spa gallery",
    "spa photos",
    "massage spa gallery",
  ],
};

export default function GalleryPage() {
  return (
    <main className="bg-white">

      {/* ================= Hero ================= */}
      {/* ================= SEO Content ================= */}

      <section className="py-0">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-5xl">

            <h2 className="text-4xl font-bold text-center text-gray-900">
              Explore Our Luxury Spa Gallery
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Browse our spa gallery and experience the peaceful atmosphere
              of Regal Spa in Banaswadi, Bangalore. Our luxurious massage
              rooms, elegant interiors, relaxing ambience, and professional
              wellness facilities are designed to provide the ultimate spa
              experience for every guest.
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Whether you're searching for a <strong>spa near me</strong>,
              <strong> massage spa in Banaswadi</strong>,
              <strong> body massage near me</strong>,
              <strong> Thai massage</strong>,
              <strong> deep tissue massage</strong>,
              <strong> luxury spa in Bangalore</strong>,
              <strong> couples spa</strong>, or a relaxing
              <strong> wellness centre</strong>, Regal Spa offers premium
              treatments using experienced therapists in a hygienic and
              luxurious environment.
            </p>

          </div>

        </div>
      </section>

      {/* ================= Gallery ================= */}

      <GalleryCard images={galleryImages} />

      {/* ================= Location ================= */}

      <section className="bg-[#faf7f2] py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-3xl bg-white p-10 shadow-xl">

            <h2 className="text-3xl font-bold text-gray-900">
              Visit Regal Spa
            </h2>

            <p className="mt-6 flex items-start gap-3 text-lg leading-8 text-gray-600">
              <MapPin className="mt-1 text-[#e9b832]" size={22} />

              <span>
                701/703, 1st Floor, KVS Vinayaka Building,
                Ram Murthy Nagar Main Road,
                OMBR Layout,
                Opp. Bharat Petrol Pump,
                Banaswadi,
                Bengaluru,
                Karnataka 560043.
              </span>
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-xl bg-gray-50 p-6">
                <h3 className="font-bold text-gray-900">
                  Nearby Areas
                </h3>

                <p className="mt-3 text-gray-600">
                  Ram Murthy Nagar,
                  OMBR Layout,
                  Horamavu,
                  Kasturi Nagar,
                  KR Puram,
                  Indiranagar,
                  Kalyan Nagar,
                  Banaswadi.
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-6">
                <h3 className="font-bold text-gray-900">
                  Popular Services
                </h3>

                <p className="mt-3 text-gray-600">
                  Thai Massage,
                  Deep Tissue Massage,
                  Aroma Therapy,
                  Swedish Massage,
                  Couples Spa,
                  Body Massage,
                  Wellness Treatments.
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-6">
                <h3 className="font-bold text-gray-900">
                  Why Choose Regal Spa?
                </h3>

                <p className="mt-3 text-gray-600">
                  Luxury interiors,
                  Professional therapists,
                  Clean environment,
                  Premium massage therapies,
                  Affordable pricing,
                  Relaxing ambience.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}