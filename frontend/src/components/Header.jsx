import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Brands', path: '/brands' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top bar */}
      <div className="bg-slate-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-cyan-400 transition-colors" data-testid="header-phone-link">
              <Phone className="w-4 h-4" />
              +91 98765 43210
            </a>
            <a href="mailto:info@karthikeyamedical.com" className="hidden sm:flex items-center gap-2 hover:text-cyan-400 transition-colors" data-testid="header-email-link">
              <Mail className="w-4 h-4" />
              info@karthikeyamedical.com
            </a>
          </div>
          <div className="text-sm">
            <span className="text-cyan-400 font-medium">B2B Pharmaceutical Distribution</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3" data-testid="header-logo-link">
              <div className="w-12 h-12 bg-cyan-700 rounded-lg flex items-center justify-center">
                <Pill className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Karthikeya Medical</h1>
                <p className="text-xs text-slate-600">Generic Medicines Distribution</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-cyan-700 ${
                    isActive(link.path) ? 'text-cyan-700' : 'text-slate-600'
                  }`}
                  data-testid={`header-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/enquiry">
                <Button className="h-11 px-8 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 transition-colors font-medium" data-testid="header-enquire-button">
                  Enquire Now
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              data-testid="header-mobile-menu-button"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden py-4 border-t border-slate-200" data-testid="header-mobile-menu">
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-cyan-50 text-cyan-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                    data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to="/enquiry" onClick={() => setIsOpen(false)}>
                  <Button className="w-full h-11 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 font-medium" data-testid="mobile-enquire-button">
                    Enquire Now
                  </Button>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;