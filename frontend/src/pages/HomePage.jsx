import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import RecommendationCarousel from '../components/RecommendationCarousel';
import { AuthContext } from '../context/AuthContext';
import { Search } from 'lucide-react';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchProducts = async () => {
      let url = '/products';
      const params = [];
      if (keyword) params.push(`keyword=${keyword}`);
      if (category) params.push(`category=${category}`);
      if (params.length > 0) url += `?${params.join('&')}`;
      
      try {
        const { data } = await api.get(url);
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products');
      }
    };

    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/products/categories');
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories');
      }
    };

    const fetchRecommendations = async () => {
      if (user) {
        try {
          const { data } = await api.get('/recommendations');
          setRecommendations(data);
        } catch (error) {
          console.error('Failed to fetch recommendations');
        }
      }
    };

    fetchProducts();
    fetchCategories();
    fetchRecommendations();
  }, [keyword, category, user]);

  return (
    <div>
      <div className="bg-brand-600 rounded-2xl p-8 mb-10 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-extrabold mb-4">Fresh Groceries Delivered Daily</h1>
          <p className="text-brand-100 text-lg mb-8">Discover our smart recommendations tailored just for you based on your unique taste.</p>
          <div className="flex bg-white rounded-lg p-1 max-w-lg shadow-sm">
            <div className="flex-grow flex items-center px-4">
              <Search className="h-5 w-5 text-gray-400" />
              <input 
                type="text" 
                className="w-full py-2 px-3 text-gray-900 focus:outline-none"
                placeholder="Search products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <select 
              className="bg-gray-50 border-l border-gray-200 text-gray-700 py-2 px-4 focus:outline-none rounded-r-md"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full hidden lg:block opacity-20">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.6,-46.5C91.4,-33.9,98,-18.8,97.4,-4.1C96.8,10.7,89.1,25.1,79.5,38C69.9,50.9,58.4,62.3,44.8,70.5C31.2,78.7,15.6,83.7,0.7,82.4C-14.2,81.2,-28.4,73.8,-42.6,65.9C-56.8,58,-71.1,49.6,-80.4,36.9C-89.7,24.2,-94,7.2,-91.3,-8.9C-88.6,-25.1,-78.9,-40.3,-66.5,-51.7C-54.1,-63.1,-39.1,-70.7,-24.5,-75.6C-9.9,-80.5,4.3,-82.7,18.4,-81C32.5,-79.3,44.6,-73.8,44.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
          </svg>
        </div>
      </div>

      {user && recommendations.length > 0 && (
        <RecommendationCarousel title="Recommended for You" products={recommendations} />
      )}

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {keyword ? 'Search Results' : category ? `${category} Products` : 'All Products'}
        </h2>
        <span className="text-gray-500">{products.length} items found</span>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
