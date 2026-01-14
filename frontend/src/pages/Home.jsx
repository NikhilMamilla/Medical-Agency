import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, ShieldCheck, Truck, Clock, Building2, ChevronRight, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, brandsRes] = await Promise.all([
          axios.get(`${API}/categories`),
          axios.get(`${API}/brands`),
        ]);
        setCategories(categoriesRes.data);
        setBrands(brandsRes.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: 'Years of Experience', value: '15+' },
    { label: 'Partner Brands', value: '25+' },
    { label: 'Product Range', value: '500+' },
    { label: 'Cities Covered', value: '50+' },
  ];

  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Authentic Products',
      description: 'Genuine medicines from licensed manufacturers',
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Timely Delivery',
      description: 'Fast and reliable distribution network',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Bulk Orders',
      description: 'Competitive pricing for wholesale buyers',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'B2B Support',
      description: 'Dedicated support for medical businesses',
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-24" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 border border-cyan-100 rounded-full">
                  <span className="w-2 h-2 bg-cyan-600 rounded-full animate-pulse"></span>
                  <span className="text-sm font-medium text-cyan-700">Trusted B2B Pharmaceutical Partner</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900" data-testid="hero-title">
                  Quality Generic Medicines for Your Business
                </h1>
                <p className="text-lg leading-relaxed text-slate-600 max-w-2xl">
                  Partner with Karthikeya Medical Agencies for authentic pharmaceutical products from leading manufacturers. Serving medical stores, hospitals, and distributors across India.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/enquiry">
                  <Button className="h-12 px-8 rounded-lg bg-amber-500 text-white hover:bg-amber-600 font-semibold text-base" data-testid="hero-enquire-button">
                    Submit Enquiry <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button className="h-12 px-8 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-transparent" data-testid="hero-products-button">
                    View Products
                  </Button>
                </Link>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  <Button className="h-12 px-8 rounded-lg bg-green-600 text-white hover:bg-green-700 font-medium" data-testid="hero-whatsapp-button">
                    WhatsApp Us
                  </Button>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8" data-testid="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-cyan-700">{stat.value}</div>
                    <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="lg:col-span-5 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1580281657527-47f249e8f4df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxwaGFybWFjaXN0JTIwY2hlY2tpbmclMjBpbnZlbnRvcnklMjB0YWJsZXR8ZW58MHx8fHwxNzY4Mzk3MjE1fDA&ixlib=rb-4.1.0&q=85"
                alt="Pharmacist checking inventory with tablet"
                className="w-full h-full object-cover"
                data-testid="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We provide reliable pharmaceutical distribution with a commitment to quality and service excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:bg-white hover:shadow-md transition-all"
                data-testid={`feature-card-${index}`}
              >
                <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-700 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24 bg-slate-50" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Product Categories
              </h2>
              <p className="text-lg text-slate-600">
                Browse our comprehensive range of pharmaceutical products
              </p>
            </div>
            <Link to="/products">
              <Button className="hidden md:flex h-11 px-6 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors" data-testid="categories-view-all">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group bg-white rounded-xl border border-slate-200 p-6 hover:border-cyan-200 hover:shadow-lg transition-all duration-300 text-center"
                data-testid={`category-card-${category.id}`}
              >
                <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-100 transition-colors">
                  <Pill className="w-8 h-8 text-cyan-700" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-cyan-700 transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 md:py-24 bg-white" data-testid="brands-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Our Partner Brands
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We work with leading pharmaceutical manufacturers to bring you quality generic medicines
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:bg-white hover:shadow-md transition-all flex items-center justify-center"
                data-testid={`brand-card-${brand.id}`}
              >
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-700">{brand.name}</div>
                  <div className="text-xs text-slate-500 mt-1">Since {brand.established_year}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/brands">
              <Button className="h-11 px-8 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 transition-colors font-medium" data-testid="brands-view-all">
                View All Brands
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-cyan-700 text-white" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto">
            Submit your enquiry today and our team will get back to you with the best pricing and availability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/enquiry">
              <Button className="h-12 px-10 rounded-lg bg-white text-cyan-700 hover:bg-slate-100 font-semibold text-base" data-testid="cta-enquire-button">
                Submit Enquiry
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="h-12 px-10 rounded-lg border-2 border-white text-white hover:bg-white/10 font-medium" data-testid="cta-contact-button">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Enquiry Button (Mobile) */}
      <a href="/enquiry" className="lg:hidden sticky-enquiry" data-testid="sticky-enquiry-button">
        <Button className="h-14 w-14 rounded-full bg-amber-500 hover:bg-amber-600 shadow-lg">
          <ArrowRight className="w-6 h-6 text-white" />
        </Button>
      </a>
    </div>
  );
};

export default Home;