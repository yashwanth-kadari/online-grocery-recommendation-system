import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="card group">
      <Link to={`/product/${product._id}`}>
        <div className="relative h-64 overflow-hidden bg-gray-100">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          {product.countInStock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold bg-red-500 px-3 py-1 rounded-full text-sm">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-5">
        <div className="text-xs text-brand-600 font-semibold mb-1 uppercase tracking-wider">{product.category}</div>
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-2 truncate group-hover:text-brand-600 transition">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-gray-900">₹{product.price.toFixed(2)}</span>
          <button 
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition ${
              product.countInStock > 0 
                ? 'bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
