import { ShieldCheck, FileText, Lock } from 'lucide-react';

const Legal = () => {
  return (
    <div className="bg-slate-50 min-h-screen" data-testid="legal-page">
      {/* Header */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4" data-testid="legal-title">
            Legal & Compliance
          </h1>
          <p className="text-lg text-slate-600">
            Our commitment to regulatory compliance and your privacy
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Licenses & Certifications */}
        <section data-testid="licenses-section">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-cyan-700" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Licenses & Certifications</h2>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Drug License</h3>
              <p className="text-slate-600 leading-relaxed">
                Karthikeya Medical Agencies is duly licensed under the Drugs and Cosmetics Act, 1940. Our drug license number is <strong>DL-XX/YYYY/12345</strong> issued by the State Drug Control Authority.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">GST Registration</h3>
              <p className="text-slate-600 leading-relaxed">
                We are registered under the Goods and Services Tax (GST) Act. Our GSTIN: <strong>36XXXXX1234X1Z5</strong>
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Quality Certifications</h3>
              <p className="text-slate-600 leading-relaxed">
                Our operations are certified under ISO 9001:2015 for Quality Management Systems, ensuring consistent quality in our distribution processes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Regulatory Compliance</h3>
              <p className="text-slate-600 leading-relaxed">
                We strictly adhere to all regulations set forth by the Central Drugs Standard Control Organization (CDSCO) and state drug control authorities. All products distributed by us are sourced from licensed pharmaceutical manufacturers.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section data-testid="privacy-section">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
              <Lock className="w-6 h-6 text-cyan-700" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Privacy Policy</h2>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Information Collection</h3>
              <p className="text-slate-600 leading-relaxed">
                We collect personal and business information that you provide through our enquiry forms, including:
              </p>
              <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 ml-4">
                <li>Business name and contact details</li>
                <li>Contact person name and designation</li>
                <li>Phone number and email address</li>
                <li>Business location (city and state)</li>
                <li>Product requirements and enquiry details</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Use of Information</h3>
              <p className="text-slate-600 leading-relaxed">
                The information collected is used solely for:
              </p>
              <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 ml-4">
                <li>Processing your enquiries and providing product information</li>
                <li>Communicating regarding pricing and availability</li>
                <li>Processing orders and coordinating deliveries</li>
                <li>Maintaining business records as required by law</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Data Protection</h3>
              <p className="text-slate-600 leading-relaxed">
                We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. Your data is stored securely and accessed only by authorized personnel.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Information Sharing</h3>
              <p className="text-slate-600 leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. Information may be shared with:
              </p>
              <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 ml-4">
                <li>Our logistics partners for delivery purposes</li>
                <li>Legal authorities when required by law</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Your Rights</h3>
              <p className="text-slate-600 leading-relaxed">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 ml-4">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (subject to legal requirements)</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Terms & Conditions */}
        <section data-testid="terms-section">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-cyan-700" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Terms & Conditions</h2>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Business Terms</h3>
              <p className="text-slate-600 leading-relaxed">
                These terms and conditions govern the use of our website and business transactions with Karthikeya Medical Agencies.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Product Information</h3>
              <p className="text-slate-600 leading-relaxed">
                While we strive to provide accurate product information, specifications, and availability, these are subject to change without notice. We recommend confirming details before placing orders.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Pricing & Orders</h3>
              <p className="text-slate-600 leading-relaxed">
                Pricing is provided on a case-by-case basis for bulk orders. Quotations are valid for 30 days unless otherwise specified. Orders are subject to product availability and acceptance by Karthikeya Medical Agencies.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Delivery Terms</h3>
              <p className="text-slate-600 leading-relaxed">
                Delivery timelines are estimates and may vary based on location and product availability. We maintain proper cold chain management for temperature-sensitive products.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Returns & Replacements</h3>
              <p className="text-slate-600 leading-relaxed">
                Products can be returned or replaced within 7 days of delivery in case of:
              </p>
              <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 ml-4">
                <li>Damaged or defective products</li>
                <li>Incorrect products delivered</li>
                <li>Expiry date issues (as per regulations)</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-2">
                All returns are subject to inspection and approval.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Limitation of Liability</h3>
              <p className="text-slate-600 leading-relaxed">
                Karthikeya Medical Agencies is a distributor and not the manufacturer of products. Product efficacy, side effects, and usage are the responsibility of the respective manufacturers. We are not liable for any direct or indirect damages arising from product use.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Disclaimer</h3>
              <p className="text-slate-600 leading-relaxed">
                This website is intended for business-to-business (B2B) transactions with licensed medical practitioners, pharmacies, and healthcare institutions. Products are prescription medicines and should be used only under medical supervision.
              </p>
            </div>
          </div>
        </section>

        {/* Contact for Legal */}
        <section className="bg-cyan-50 border border-cyan-200 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Questions About Our Policies?</h3>
          <p className="text-slate-600 mb-6">
            If you have any questions about our privacy policy, terms of service, or compliance, please contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:legal@karthikeyamedical.com">
              <button className="h-11 px-8 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 transition-colors font-medium">
                Email Legal Team
              </button>
            </a>
            <a href="/contact">
              <button className="h-11 px-8 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-white">
                Contact Us
              </button>
            </a>
          </div>
        </section>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500">
          Last Updated: January 2025
        </div>
      </div>
    </div>
  );
};

export default Legal;