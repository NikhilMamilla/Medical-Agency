import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Building2, Package, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [brand, setBrand] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API}/products/${productId}`);
        setProduct(response.data);

        // Fetch brand and category details
        const [brandRes, categoryRes] = await Promise.all([
          axios.get(`${API}/brands/${response.data.brand_id}`),
          axios.get(`${API}/categories`),
        ]);
        setBrand(brandRes.data);
        const cat = categoryRes.data.find(c => c.id === response.data.category_id);
        setCategory(cat);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="h-96 bg-slate-200 rounded-2xl"></div>
              <div className="space-y-4">
                <div className="h-12 bg-slate-200 rounded"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
          <Link to="/products">
            <Button className="h-11 px-8 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 font-medium">
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen" data-testid="product-detail">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-cyan-700 transition-colors" data-testid="back-to-products">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative h-[500px] bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-lg" data-testid="product-image">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6" data-testid="product-info">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-100" data-testid="product-category">
                  {category?.name}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-green-100 text-green-700"
                  data-testid="product-stock">
                  In Stock
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4" data-testid="product-name">
                {product.name}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed" data-testid="product-description">
                {product.description}
              </p>
            </div>

            {/* Product Specifications */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Product Specifications</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Composition</p>
                  <p className="text-base font-medium text-slate-900" data-testid="product-composition">{product.composition}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Packing</p>
                  <p className="text-base font-medium text-slate-900" data-testid="product-packing">{product.packing}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Category</p>
                  <p className="text-base font-medium text-slate-900">{category?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Manufacturer</p>
                  <p className="text-base font-medium text-slate-900" data-testid="product-brand">{brand?.name}</p>
                </div>
              </div>
            </div>

            {/* Brand Info */}
            {brand && (
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100" data-testid="brand-info">
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="w-5 h-5 text-cyan-700" />
                  <h3 className="text-lg font-semibold text-slate-900">About {brand.name}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{brand.description}</p>
                {brand.established_year && (
                  <p className="text-sm text-slate-500">
                    Established: {brand.established_year}
                  </p>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link to="/enquiry" className="flex-1">
                <Button className="w-full h-12 px-8 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-base" data-testid="product-enquire-button">
                  Request Bulk Enquiry
                </Button>
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button className="h-12 px-8 rounded-lg bg-green-600 text-white hover:bg-green-700 font-medium" data-testid="product-whatsapp-button">
                  WhatsApp
                </Button>
              </a>
            </div>

            {/* Additional Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This is a B2B platform. For bulk orders and pricing, please submit an enquiry or contact our sales team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;