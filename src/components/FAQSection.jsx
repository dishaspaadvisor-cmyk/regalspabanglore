"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/sitedata";

export default function FAQSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#faf8f5] py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-14 text-center">
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-[#e9b832]">
            Frequently Asked Questions
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Find answers to common questions about our massage therapies,
            appointments, facilities, and wellness services at Regal Spa.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <button
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
                className="flex w-full items-center text-black justify-between px-6 py-5 text-left"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`h-5 w-5 transition-transform duration-300 ${
                    active === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  active === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-gray-600 leading-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}