import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <div className="bg-slate-50 min-h-screen" data-testid="contact-page">
      {/* Header */}
      <section className="bg-gradient-to-br from-cyan-700 to-cyan-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="contact-title">
            Get In Touch
          </h1>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            We're here to help with your pharmaceutical needs. Reach out to us through any of these channels.
          </p>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Information</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  Have questions about our products or services? Our team is ready to assist you with bulk orders, pricing, and availability.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Address */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex gap-4" data-testid="contact-address">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-cyan-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Office Address</h3>
                    <p className="text-slate-600">
                      123 Medical Plaza, Begumpet<br />
                      Hyderabad, Telangana 500001<br />
                      India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex gap-4" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-cyan-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Phone</h3>
                    <a href="tel:+919876543210" className="text-cyan-700 hover:text-cyan-800 font-medium">
                      +91 98765 43210
                    </a>
                    <p className="text-sm text-slate-500 mt-1">Sales & Support</p>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex gap-4" data-testid="contact-email">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-cyan-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Email</h3>
                    <a href="mailto:info@karthikeyamedical.com" className="text-cyan-700 hover:text-cyan-800 font-medium">
                      info@karthikeyamedical.com
                    </a>
                    <p className="text-sm text-slate-500 mt-1">General Enquiries</p>
                    <a href="mailto:sales@karthikeyamedical.com" className="text-cyan-700 hover:text-cyan-800 font-medium block mt-2">
                      sales@karthikeyamedical.com
                    </a>
                    <p className="text-sm text-slate-500 mt-1">Bulk Orders & Pricing</p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex gap-4" data-testid="contact-hours">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-cyan-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Business Hours</h3>
                    <div className="space-y-1 text-slate-600">
                      <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6" data-testid="contact-whatsapp">
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-slate-900">Quick Response via WhatsApp</h3>
                </div>
                <p className="text-slate-600 mb-4">
                  Get instant support and quick responses to your queries on WhatsApp.
                </p>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  <Button className="h-11 px-8 rounded-lg bg-green-600 text-white hover:bg-green-700 font-medium" data-testid="contact-whatsapp-button">
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg" data-testid="contact-map">
                <div className="aspect-[4/3] relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3264617132!2d78.45715431487742!3d17.441379288051774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c8e1b7d5e5%3A0x1234567890abcdef!2sBegumpet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                    title="Karthikeya Medical Agencies Location"
                  ></iframe>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Our Location</h3>
                  <p className="text-slate-600 text-sm">
                    We're located in the heart of Hyderabad, easily accessible from major areas.
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-6 bg-cyan-50 border border-cyan-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">For Bulk Orders</h3>
                <p className="text-slate-600 text-sm mb-4">
                  For large volume orders and custom requirements, please submit an enquiry form and our sales team will contact you with detailed pricing and delivery options.
                </p>
                <a href="/enquiry">
                  <Button className="w-full h-11 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 font-medium" data-testid="contact-enquiry-button">
                    Submit Enquiry
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white" data-testid="contact-faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Quick answers to common questions</p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">What is the minimum order quantity?</h3>
              <p className="text-slate-600">
                Minimum order quantities vary by product. Please contact us with your requirements for specific details.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Do you deliver pan-India?</h3>
              <p className="text-slate-600">
                Yes, we have a distribution network covering 50+ cities across India. Delivery times vary based on location.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">How can I check product availability?</h3>
              <p className="text-slate-600">
                You can submit an enquiry form with your product list, or contact our sales team directly via phone or WhatsApp.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">What are your payment terms?</h3>
              <p className="text-slate-600">
                We offer flexible payment terms for registered businesses. Please discuss with our sales team for specific arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;