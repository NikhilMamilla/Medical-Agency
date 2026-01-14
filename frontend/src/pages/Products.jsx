import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState('');

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [categoriesRes, brandsRes] = await Promise.all([
          axios.get(`${API}/categories`),
          axios.get(`${API}/brands`),
        ]);
        setCategories(categoriesRes.data);
        setBrands(brandsRes.data);
      } catch (error) {
        console.error('Error fetching filters:', error);
      }
    };
    fetchFilters();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (selectedCategory) params.append('category_id', selectedCategory);
        if (selectedBrand) params.append('brand_id', selectedBrand);
        params.append('limit', '50');

        const response = await axios.get(`${API}/products?${params.toString()}`);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchTerm, selectedCategory, selectedBrand]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSearchParams({});
  };

  const getBrandName = (brandId) => {
    const brand = brands.find(b => b.id === brandId);
    return brand ? brand.name : '';
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : '';
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-white py-12 border-b border-slate-200" data-testid="products-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4" data-testid="products-title">
            Our Products
          </h1>
          <p className="text-lg text-slate-600">
            Browse our comprehensive range of quality generic medicines from trusted manufacturers
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-8 sticky top-24 h-fit" data-testid="products-filters">
            {/* Search */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Products
              </h3>
              <Input
                type="text"
                placeholder="Search by name or composition..."
                value={searchTerm}
                onChange={handleSearch}
                className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                data-testid="products-search-input"
              />
            </div>

            {/* Category Filter */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Category
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategory === ''
                      ? 'bg-cyan-50 text-cyan-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  data-testid="category-filter-all"
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-cyan-50 text-cyan-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                    data-testid={`category-filter-${category.id}`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Brand</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedBrand('')}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                    selectedBrand === ''
                      ? 'bg-cyan-50 text-cyan-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  data-testid="brand-filter-all"
                >
                  All Brands
                </button>
                {brands.slice(0, 10).map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => setSelectedBrand(brand.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      selectedBrand === brand.id
                        ? 'bg-cyan-50 text-cyan-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                    data-testid={`brand-filter-${brand.id}`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {(searchTerm || selectedCategory || selectedBrand) && (
              <Button
                onClick={clearFilters}
                className="w-full h-11 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-transparent"
                data-testid="clear-filters-button"
              >
                Clear Filters
              </Button>
            )}
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3" data-testid="products-grid">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 animate-pulse">
                    <div className="w-full h-48 bg-slate-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center" data-testid="no-products">
                <p className="text-slate-600 text-lg">No products found. Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <div className="mb-6 text-sm text-slate-600">
                  Showing {products.length} product{products.length !== 1 ? 's' : ''}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="group relative bg-white rounded-xl border border-slate-200 p-4 hover:border-cyan-200 hover:shadow-lg transition-all duration-300 product-card-hover"
                      data-testid={`product-card-${product.id}`}
                    >
                      <div className="relative w-full h-48 bg-slate-100 rounded-lg mb-4 overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-cyan-700 transition-colors">
                            {product.name}
                          </h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-100 flex-shrink-0">
                            {getCategoryName(product.category_id)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">Composition:</span> {product.composition}
                        </p>
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">Brand:</span> {getBrandName(product.brand_id)}
                        </p>
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">Packing:</span> {product.packing}
                        </p>
                        <div className="pt-4 flex gap-3">
                          <Link to={`/products/${product.id}`} className="flex-1">
                            <Button className="w-full h-10 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors" data-testid={`view-details-${product.id}`}>
                              View Details
                            </Button>
                          </Link>
                          <Link to="/enquiry">
                            <Button className="h-10 px-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium" data-testid={`enquire-${product.id}`}>
                              Enquire
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;