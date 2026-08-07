import Image from "next/image";
import {
  Building2,
  ClipboardCheck,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Luxury Spa",
    subtitle: "Premium Wellness Center",
  },
  {
    icon: ClipboardCheck,
    title: "Personalized",
    subtitle: "Treatment Plans",
  },
  {
    icon: Sparkles,
    title: "Professional",
    subtitle: "Spa Therapies",
  },
  {
    icon: HeartHandshake,
    title: "Certified",
    subtitle: "Expert Therapists",
  },
];

export default function About() {
  return (
    <section className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <p className="uppercase tracking-[4px] text-[#e9b832] text-sm font-semibold">
            About Our Spa
          </p>

          <h2 className="mt-4 text-4xl lg:text-5xl font-serif font-semibold text-[#e9b832]">
            Why Clients Choose Our Spa
          </h2>

        </div>

        {/* Features */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center">
                <item.icon className="w-8 h-8 text-[#e9b832]" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-600 text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}

        </div>

        {/* Main Card */}

        <div className="bg-[#F8F3EC] rounded-2xl p-8 lg:p-16">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Image */}

            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-xl">

              <Image
                src="/services/2.png"
                alt="Luxury Spa Interior with Professional Massage Therapy"
                fill
                sizes="(max-width:768px)100vw,50vw"
                className="object-cover object-top"
              />

            </div>

            {/* Content */}

            <div>

              <span className="uppercase tracking-[4px] text-sm text-[#e9b832] font-semibold">
                Wellness With Purpose
              </span>

              <h2 className="mt-5 text-4xl lg:text-5xl font-serif text-gray-900 leading-tight">
                Experience Luxury
                <br />
                Spa & Wellness
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-8">
                At Luxury Spa, every treatment begins with understanding your
                body, wellness goals, and comfort. Our experienced therapists
                create personalized massage therapies that help reduce stress,
                relieve muscle tension, and restore balance.
              </p>

              <p className="mt-5 text-lg text-gray-600 leading-8">
                From relaxing Aroma Therapy and Deep Tissue Massage to
                traditional Thai Massage, we focus on delivering professional
                treatments in a peaceful and hygienic environment designed for
                complete rejuvenation.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}