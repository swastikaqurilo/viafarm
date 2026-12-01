import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const LAST_UPDATED = "November 30, 2026";

export default function TermsAndConditions() {
  return (
    <main className="bg-[#f5f8ed] min-h-screen">
      {/* HERO */}
      <section className="bg-[#004b1f] text-white py-20 px-10">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#9ad35d] hover:text-white transition-colors text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <p className="text-[#9ad35d] font-semibold uppercase tracking-wider text-sm mt-8">
            LEGAL
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Terms &amp; Conditions
          </h1>

          <p className="text-gray-300 mt-4 max-w-2xl leading-7">
            Please read these Terms &amp; Conditions carefully before using
            Viafarma. By accessing or using our platform, you agree to be bound
            by these terms.
          </p>

          <p className="text-gray-400 text-sm mt-6">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 px-10">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-[#e3ead2] p-8 md:p-12">
          <div className="space-y-10 text-gray-600 leading-7">
            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                1. Acceptance of Terms
              </h2>
              <p>
                By creating an account, browsing, or placing an order on
                Viafarma, you confirm that you are at least 18 years of age (or
                have parental consent) and that you accept these Terms &amp;
                Conditions in full. If you do not agree, please discontinue use
                of the platform.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                2. About Viafarma
              </h2>
              <p>
                Viafarma is a marketplace that connects local vendors of fresh
                produce with everyday customers. We do not grow, pack, or
                directly sell the products listed — those transactions are
                between you and the respective vendor. We facilitate discovery,
                ordering, and delivery coordination.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                3. User Accounts
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  You are responsible for keeping your login credentials
                  confidential.
                </li>
                <li>
                  All activity under your account is your responsibility.
                </li>
                <li>
                  You agree to provide accurate, current, and complete
                  information during registration and checkout.
                </li>
                <li>
                  We reserve the right to suspend or terminate accounts that
                  violate these terms or engage in fraudulent activity.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                4. For Vendors
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Vendors must list only products they are legally permitted to
                  sell.
                </li>
                <li>
                  Pricing, availability, and product descriptions are the
                  vendor's responsibility and must be accurate.
                </li>
                <li>
                  Vendors agree to fulfil confirmed orders in good faith and
                  within the stated timelines.
                </li>
                <li>
                  Viafarma may charge a service or commission fee, which will be
                  disclosed to vendors before listing.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                5. Orders, Pricing &amp; Payments
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  All prices displayed are inclusive of applicable taxes unless
                  stated otherwise.
                </li>
                <li>
                  Orders are confirmed only after successful payment and vendor
                  acceptance.
                </li>
                <li>
                  We reserve the right to cancel orders due to stock
                  unavailability, pricing errors, or suspected fraud — in which
                  case a full refund will be issued.
                </li>
                <li>
                  Payment processing is handled by third-party gateways; we do
                  not store your card details.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                6. Delivery
              </h2>
              <p>
                Delivery timelines are estimates and may vary based on vendor
                location, product availability, and weather. Risk of loss passes
                to you upon delivery. If an order arrives damaged or incomplete,
                please report it within 24 hours through our support channels.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                7. Cancellations &amp; Refunds
              </h2>
              <p>
                Cancellations are permitted until the vendor begins preparing
                your order. Refunds for eligible cancellations or quality issues
                will be processed to the original payment method within 5–7
                business days. Perishable items may not be eligible for return
                once delivered.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                8. Prohibited Conduct
              </h2>
              <p className="mb-2">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the platform for any unlawful purpose.</li>
                <li>
                  Post false, misleading, or defamatory content in reviews or
                  listings.
                </li>
                <li>
                  Attempt to reverse-engineer, scrape, or disrupt the platform.
                </li>
                <li>
                  Impersonate another person, vendor, or Viafarma staff.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                9. Intellectual Property
              </h2>
              <p>
                All content on Viafarma — including the logo, text, graphics,
                and software — is owned by or licensed to us and may not be
                copied, modified, or distributed without prior written consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                10. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by law, Viafarma is not liable
                for indirect, incidental, or consequential damages arising from
                your use of the platform, including losses caused by vendor
                conduct, delivery delays, or product quality. Our total
                liability for any claim shall not exceed the amount you paid for
                the relevant order.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                11. Changes to These Terms
              </h2>
              <p>
                We may update these Terms &amp; Conditions from time to time.
                Material changes will be communicated via email or a prominent
                notice on the platform. Continued use after changes take effect
                constitutes acceptance of the revised terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                12. Governing Law
              </h2>
              <p>
                These terms are governed by the laws of India. Any disputes
                shall be subject to the exclusive jurisdiction of the courts in
                Bengaluru, Karnataka.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-3">
                13. Contact Us
              </h2>
              <p className="mb-2">
                For questions about these Terms &amp; Conditions, reach out to:
              </p>
              <ul className="space-y-1">
                <li>
                  📧{" "}
                  <a
                    href="mailto:viafarmcare@gmail.com"
                    className="text-[#5b9e1b] font-semibold hover:underline"
                  >
                    viafarmcare@gmail.com
                  </a>
                </li>
                <li>📞 +91 9895776556</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}