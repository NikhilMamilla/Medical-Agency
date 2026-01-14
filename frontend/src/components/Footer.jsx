import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Pill } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-cyan-700 rounded-lg flex items-center justify-center">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold">Karthikeya Medical</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted partner in pharmaceutical distribution. Quality generic medicines from leading manufacturers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm" data-testid="footer-about-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm" data-testid="footer-products-link">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/brands" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm" data-testid="footer-brands-link">
                  Brands
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm" data-testid="footer-enquiry-link">
                  Enquiry
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm" data-testid="footer-contact-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Tablets</li>
              <li>Syrups</li>
              <li>Injections</li>
              <li>Ointments</li>
              <li>Capsules</li>
              <li>Drops</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">
                  123 Medical Plaza, Hyderabad, Telangana 500001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors" data-testid="footer-phone-link">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href="mailto:info@karthikeyamedical.com" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors" data-testid="footer-email-link">
                  info@karthikeyamedical.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2025 Karthikeya Medical Agencies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/legal" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors" data-testid="footer-legal-link">
              Privacy Policy
            </Link>
            <Link to="/legal" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors" data-testid="footer-terms-link">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;