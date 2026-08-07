export const metadata = {
  title: "Terms & Conditions | Regal Spa",
  description:
    "Read the Terms and Conditions for using Regal Spa's website and booking our wellness services.",
};

export default function Terms() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          Terms & Conditions
        </h1>

        <div className="space-y-8 text-gray-700 leading-8">

          <p>
            Welcome to Regal Spa. By accessing our website or booking our
            services, you agree to comply with these Terms and Conditions.
          </p>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Appointments
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Appointments are subject to availability.</li>
              <li>Please arrive at least 10 minutes before your scheduled appointment.</li>
              <li>Late arrivals may result in reduced treatment time.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Cancellation Policy
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Please inform us as early as possible if you need to cancel or reschedule.</li>
              <li>Repeated no-shows may affect future booking availability.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Health Information
            </h2>

            <p>
              Guests should inform our therapists of any medical conditions,
              allergies, injuries, or pregnancy before receiving treatments.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Personal Belongings
            </h2>

            <p>
              Regal Spa is not responsible for loss or damage to personal
              belongings brought onto the premises.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Code of Conduct
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Guests must behave respectfully toward staff and other visitors.</li>
              <li>Abusive or inappropriate behavior will result in refusal of service.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Payments
            </h2>

            <p>
              Payment must be completed upon completion of the selected
              services unless otherwise agreed.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Website Usage
            </h2>

            <p>
              All content on this website, including text, images, branding,
              and graphics, is the property of Regal Spa and may not be copied,
              reproduced, or distributed without written permission.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Limitation of Liability
            </h2>

            <p>
              Regal Spa is not liable for any indirect, incidental, or
              consequential damages arising from the use of our website or spa
              services.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Changes to Terms
            </h2>

            <p>
              We reserve the right to update these Terms and Conditions without
              prior notice. Continued use of our website constitutes acceptance
              of the revised terms.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-black">
              Contact
            </h2>

            <p>
              For questions regarding these Terms and Conditions, please contact
              Regal Spa through our Contact page.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}