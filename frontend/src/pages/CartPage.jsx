import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

const CartPage = () => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const checkoutHandler = () => {
    if (!user) {
      navigate('/login?redirect=cart');
      return;
    }
    navigate('/checkout');
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-brand-50 p-6 rounded-full mb-6">
          <ShoppingBag className="h-16 w-16 text-brand-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">Look like you haven't added any groceries to your cart yet.</p>
        <Link to="/" className="btn-primary py-3 px-8 text-lg flex items-center gap-2 shadow-sm shadow-brand-200">
          Start Shopping <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
        <ShoppingCart className="text-brand-600 h-8 w-8" /> 
        Shopping Cart
      </h1>
      
      {error && <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-6 font-medium">{error}</div>}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.product} className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
              <div className="flex items-center gap-4 w-full sm:w-auto flex-grow">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md bg-gray-50" />
                <div>
                  <Link to={`/product/${item.product}`} className="text-lg font-bold text-gray-900 hover:text-brand-600 transition truncate block max-w-[200px]">
                    {item.name}
                  </Link>
                  <p className="text-brand-600 font-bold mt-1">₹{item.price.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
                <select
                  value={item.qty}
                  onChange={(e) => addToCart({
                    _id: item.product,
                    name: item.name,
                    image: item.image,
                    price: item.price,
                    countInStock: item.countInStock
                  }, Number(e.target.value))}
                  className="bg-transparent font-medium py-1 focus:outline-none focus:ring-2 focus:ring-brand-500 rounded"
                >
                  {[...Array(item.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
                
                <button
                  type="button"
                  onClick={() => removeFromCart(item.product)}
                  className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-md transition"
                  title="Remove Item"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-gray-600">
                <span>Items ({totalItems})</span>
                <span className="font-semibold text-gray-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between items-center text-xl font-bold text-gray-900">
                <span>Subtotal</span>
                <span className="text-brand-600">₹{subtotal}</span>
              </div>
            </div>

            <button
              type="button"
              className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 text-lg shadow-sm shadow-brand-200 transition ${cartItems.length === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed hidden' : 'bg-brand-600 text-white hover:bg-brand-700'}`}
              disabled={cartItems.length === 0 || loading}
              onClick={checkoutHandler}
            >
              {loading ? 'Processing...' : 'Proceed To Checkout'} <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
