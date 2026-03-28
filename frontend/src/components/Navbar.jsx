import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, Heart, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const wishlistCount = wishlistItems.length;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight text-brand-600 flex items-center gap-2">
          <Package className="h-8 w-8" />
          FreshCart
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/wishlist" className="relative text-gray-600 hover:text-red-600 transition">
            <Heart className="h-6 w-6" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative text-gray-600 hover:text-brand-600 transition">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              {user.isAdmin && (
                <Link to="/admin/dashboard" className="text-yellow-600 hover:text-yellow-800 transition" title="Admin Panel">
                  <LayoutDashboard className="h-6 w-6" />
                </Link>
              )}
              <Link to="/orders" className="text-sm font-medium text-gray-700 hover:text-brand-600">
                Orders
              </Link>
              <div className="flex items-center gap-2 text-sm font-medium text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full">
                <User className="h-4 w-4" />
                {user.name}
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 transition p-1"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-secondary text-sm">Log In</Link>
              <Link to="/register" className="btn-primary text-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
