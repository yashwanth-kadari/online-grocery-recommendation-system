import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Heart } from 'lucide-react';
import api from '../utils/api';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { AuthContext } from '../context/AuthContext';
import RecommendationCarousel from '../components/RecommendationCarousel';

const ProductDetailsPage = () => {
  const [product, setProduct] = useState({});
  const [similarProducts, setSimilarProducts] = useState([]);
  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
  const { user } = useContext(AuthContext);
  const inWishlist = isInWishlist(id);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        
        // Track recently viewed
        if (user) {
          await api.post(`/recently-viewed/${id}`);
        }
      } catch (error) {
        console.error('Failed to fetch product');
      }
    };
    const fetchSimilarProducts = async () => {
      try {
        const { data } = await api.get(`/recommendations/similar/${id}`);
        setSimilarProducts(data);
      } catch (error) {
        console.error('Failed to fetch similar products');
      }
    };

    fetchProduct();
    fetchSimilarProducts();
  }, [id, user]);

  const addToCartHandler = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleWishlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (inWishlist) {
      await removeFromWishlist(id);
    } else {
      await addToWishlist(id);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await api.post(`/products/${id}/reviews`, {
        rating: reviewRating,
        comment: reviewText
      });
      setReviewText('');
      setReviewRating(5);
      // Refetch product to see new review
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Failed to add review');
    }
  };

  if (!product.name) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-brand-600 mb-6 font-medium transition">
        <ArrowLeft className="h-5 w-5" />
        Go Back
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 flex items-center justify-center relative p-8">
            <img src={product.image} alt={product.name} className="max-h-[500px] object-contain rounded-lg shadow-sm" />
            {product.countInStock === 0 && (
              <div className="absolute top-4 right-4 bg-red-500 text-white font-bold px-3 py-1 rounded-full text-sm">
                Out of Stock
              </div>
            )}
          </div>
          
          <div className="p-8 flex flex-col justify-center">
            <span className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-2">{product.category}</span>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500 text-lg">★</span>
                <span className="font-semibold">{product.rating?.toFixed(1) || 0}</span>
                <span className="text-gray-600">({product.numReviews || 0} reviews)</span>
              </div>
              <button
                onClick={handleWishlist}
                className={`p-2 rounded-full transition ${inWishlist ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'}`}
                title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={24} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>
            
            <p className="text-2xl font-bold text-gray-900 mb-6">₹{product.price.toFixed(2)}</p>
            <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>
            
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <div className="flex justify-between font-medium text-gray-900 mb-4">
                <span>Status:</span>
                <span className={product.countInStock > 0 ? 'text-green-600' : 'text-red-600'}>
                  {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              
              {product.countInStock > 0 && (
                <div className="flex items-center justify-between font-medium text-gray-900 mb-6">
                  <span>Quantity:</span>
                  <select 
                    value={qty} 
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="border border-gray-300 rounded-lg py-1 px-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    {[...Array(product.countInStock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              <button 
                onClick={addToCartHandler}
                disabled={product.countInStock === 0}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-lg transition ${
                  product.countInStock > 0 
                    ? 'bg-brand-600 text-white hover:bg-brand-700' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {product.reviews && product.reviews.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review, idx) => (
              <div key={idx} className="border-b pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{review.name}</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}>★</span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {user && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Write a Review</h2>
          <form onSubmit={handleAddReview}>
            <div className="mb-4">
              <label className="block font-semibold mb-2">Rating</label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full border border-gray-300 p-3 rounded-lg"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} - {'★'.repeat(n)}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block font-semibold mb-2">Comment</label>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg"
                rows="4"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-brand-600 text-white py-3 px-6 rounded-lg hover:bg-brand-700 font-semibold"
            >
              Submit Review
            </button>
          </form>
        </div>
      )}

      {similarProducts.length > 0 && (
        <RecommendationCarousel title="Similar Products You Might Like" products={similarProducts} />
      )}
    </div>
  );
};

export default ProductDetailsPage;
