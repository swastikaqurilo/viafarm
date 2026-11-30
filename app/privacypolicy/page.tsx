import React from 'react';
import Image from 'next/image';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] font-sans selection:bg-[#004B1F] selection:text-[#FFFFFF]">
      
      {/* ======================================================== */}
      {/* HERO SECTION */}
      {/* ======================================================== */}
      <section className="bg-[#F0FDF4] py-16 md:py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#004B1F] tracking-tight mb-6">
              Privacy Policy
            </h1>
            
            <p className="text-[#004B1F]/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              By using ViaFarm, you agree to the collection and use of information in accordance with this Privacy Policy. We value your privacy and are committed to protecting your personal information.
            </p>

            {/* Last Updated Badge */}
            <div className="inline-block border border-[#004B1F] text-[#004B1F] px-5 py-2 rounded-lg font-medium text-sm md:text-base bg-transparent">
              Last Updated November 30, 2026
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[700px] aspect-square">
              <Image 
                src="/vegetable.png" 
                alt="Fresh Vegetables Basket" 
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </section>

           {/* ======================================================== */}
      {/* CONTENT SECTION */}
      {/* ======================================================== */}
      <section className="py-20 px-2 md:px-4 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto">
          
          {/* Reduced padding on left/right */}
          <div className="bg-[#FFFFFF] border border-gray-200 rounded-3xl py-12 px-6 md:py-16 md:px-8 shadow-sm">
            
            <div className="space-y-14">
              
              {/* Section 1 */}
              <div>
                {/* REVERTED HEADING SIZE to text-2xl md:text-3xl */}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  We collect limited personal data only as necessary to operate the Platform:
                </p>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600 leading-relaxed">
                  <li><strong className="text-gray-900 font-semibold">Account Information:</strong> When you register (as a customer or farmer), we collect your name, phone number, email address (optional), and delivery address/location.</li>
                  <li><strong className="text-gray-900 font-semibold">Order Information:</strong> Details of products you purchase or list, transaction amounts, and delivery preferences.</li>
                  <li><strong className="text-gray-900 font-semibold">Usage Data:</strong> App interactions, pages visited, and crash reports collected anonymously to improve performance.</li>
                  <li><strong className="text-gray-900 font-semibold">Device Information:</strong> IP address, device ID, operating system, and browser type for security and debugging.</li>
                </ul>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">We use your information only for:</p>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600 leading-relaxed mb-6">
                  <li>Creating and managing your account.</li>
                  <li>Processing orders and facilitating communication between customers and farmers.</li>
                  <li>Sending order confirmations, delivery updates, and support messages.</li>
                  <li>Improving the platform (fixing bugs and analyzing usage trends).</li>
                  <li>Enforcing our Terms & Conditions and preventing fraud.</li>
                </ul>
                <p className="text-lg text-gray-700 font-medium leading-relaxed">
                  We do not use your data for advertising, profiling, or automated decision-making.
                </p>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">3. Sharing of Information</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  ViaFarm does not sell, rent, or trade your personal data to third parties. We share data only in limited circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600 leading-relaxed">
                  <li><strong className="text-gray-900 font-semibold">With Farmers:</strong> When you place an order, the relevant farmer receives your name, phone number, and delivery address solely to fulfill the order.</li>
                  <li><strong className="text-gray-900 font-semibold">Service Providers:</strong> Third-party tools like hosting, analytics (e.g., Firebase), or payment gateways may process limited information.</li>
                  <li><strong className="text-gray-900 font-semibold">Legal Obligations:</strong> If required by law, court order, or government regulations.</li>
                  <li><strong className="text-gray-900 font-semibold">Business Transfers:</strong> In the event of a merger or acquisition, your data may be transferred with prior notice.</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">4. Data Retention</h2>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600 leading-relaxed">
                  <li><strong className="text-gray-900 font-semibold">Customer Data:</strong> Retained while your account is active. Deleted within 30 days after account deletion, except legally required records (up to 7 years).</li>
                  <li><strong className="text-gray-900 font-semibold">Farmer Data:</strong> Retained during seller agreements and tax/legal compliance periods.</li>
                  <li><strong className="text-gray-900 font-semibold">Usage Logs:</strong> Aggregated and anonymized after 12 months.</li>
                </ul>
              </div>

              {/* Section 5 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">5. Your Rights (GDPR / CCPA / Similar Laws)</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">Depending on your location, you may have the right to:</p>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600 leading-relaxed mb-6">
                  <li>Access, correct, or delete your personal data.</li>
                  <li>Withdraw consent for optional data processing.</li>
                  <li>Request data portability.</li>
                  <li>Lodge a complaint with a supervisory authority.</li>
                </ul>
                <p className="text-lg text-gray-600 mb-3 leading-relaxed">To exercise these rights, contact us at:</p>
                <a href="mailto:kawshaldas@gmail.com" className="text-lg text-[#004B1F] font-bold underline hover:text-[#003816] transition-colors">
                  kawshaldas@gmail.com
                </a>
                <p className="text-lg text-gray-600 mt-5 leading-relaxed">
                  We will respond to your request within 30 days.
                </p>
              </div>

              {/* Section 6 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">6. Security</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  We implement reasonable technical and organizational safeguards including encryption, access controls, and regular updates to protect your data.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  However, no transmission method over the Internet is 100% secure and you use the platform at your own risk.
                </p>
              </div>

              {/* Section 7 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">7. Children&apos;s Privacy</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  ViaFarm is not intended for users under the age of 13. We do not knowingly collect personal data from children.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  If you believe a child has provided information, please contact us for deletion.
                </p>
              </div>

              {/* Section 8 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">8. Donations</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  Donations are voluntary and processed through third-party payment gateways.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We collect only donation amount and timestamp. No recurring billing or financial information is stored by ViaFarm.
                </p>
              </div>

              {/* Section 9 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">9. Changes to This Privacy Policy</h2>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  We may update this Privacy Policy occasionally.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Material changes will be communicated via app notification or email. Continued use of ViaFarm means you accept the revised policy.
                </p>
              </div>

              {/* Section 10 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">10. Contact Us</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  For privacy-related questions, complaints, or requests:
                </p>
                <div className="bg-[#F0FDF4] p-6 md:p-8 rounded-xl border border-[#004B1F]/10 inline-block">
                  <p className="font-bold text-gray-900 text-xl mb-3">ViaFarm Support</p>
                  <p className="text-lg text-gray-600 mb-2">
                    Email: <a href="mailto:viafarmcare@gmail.com" className="text-[#004B1F] underline font-medium hover:text-[#003816]">viafarmcare@gmail.com</a>
                  </p>
                  <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                    Address: Flat No. 087, 180, White Building, Sukalwada, Korgao, Pernem, North Goa, Goa-403512
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
