import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Building2, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${API}/brands${searchTerm ? `?search=${searchTerm}` : ''}`);
        setBrands(response.data);
      } catch (error) {
        console.error('Error fetching brands:', error);
      } finally {
        setLoading(false);
      }
    };
    const debounce = setTimeout(fetchBrands, 300);
    return () => clearTimeout(debounce);
  }, [searchTerm]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-cyan-700 to-cyan-900 text-white py-20" data-testid="brands-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="brands-title">
            Our Partner Brands
          </h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto mb-8">
            We collaborate with leading pharmaceutical manufacturers to provide authentic generic medicines
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-14 pl-12 pr-4 rounded-xl bg-white border-none text-slate-900 text-lg"
                data-testid="brands-search-input"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-16" data-testid="brands-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-8 animate-pulse">
                  <div className="h-6 bg-slate-200 rounded w-1/2 mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                </div>
              ))}
            </div>
          ) : brands.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center" data-testid="no-brands">
              <p className="text-slate-600 text-lg">No brands found. Try adjusting your search.</p>
            </div>
          ) : (
            <>
              <div className="mb-8 text-sm text-slate-600">
                Showing {brands.length} brand{brands.length !== 1 ? 's' : ''}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {brands.map((brand) => (
                  <div
                    key={brand.id}
                    className="bg-white rounded-xl border border-slate-200 p-8 hover:border-cyan-200 hover:shadow-lg transition-all duration-300"
                    data-testid={`brand-card-${brand.id}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-cyan-700" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">{brand.name}</h3>
                          {brand.established_year && (
                            <p className="text-sm text-slate-500">Since {brand.established_year}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{brand.description}</p>

                    <div className="flex flex-col gap-3">
                      <Link to={`/products?brand=${brand.id}`}>
                        <Button className="w-full h-10 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 font-medium" data-testid={`view-products-${brand.id}`}>
                          View Products
                        </Button>
                      </Link>
                      {brand.website && (
                        <a
                          href={brand.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg border-2 border-slate-200 text-slate-600 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium"
                          data-testid={`brand-website-${brand.id}`}
                        >
                          Visit Website <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white" data-testid="brands-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Looking for a specific brand or product?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Contact us to check availability and get bulk pricing for your business needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/enquiry">
              <Button className="h-12 px-10 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold" data-testid="brands-enquire-button">
                Submit Enquiry
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="h-12 px-10 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-transparent" data-testid="brands-contact-button">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Brands;