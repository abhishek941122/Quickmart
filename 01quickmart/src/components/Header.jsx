import { Search, MapPin, ShoppingCart, LogOut, User, Package } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Header({ onCartClick }) {
  const totalItems = useCartStore((state) => state.totalItems());
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            Q
          </div>
          <span className="font-bold text-xl text-green-700">QuickMart</span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for atta, milk, chips..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-green-700">
            <MapPin className="w-5 h-5" />
            <span>Home</span>
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              {/* ===== My Orders Link ===== */}
              <Link
                to="/my-orders"
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-green-700"
              >
                <Package className="w-4 h-4" />
                <span>My Orders</span>
              </Link>

              {/* User Name */}
              <div className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-700">
                <User className="w-4 h-4" />
                <span>{user.name}</span>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-green-700 hover:underline"
            >
              Login
            </Link>
          )}

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative bg-green-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-green-700 flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-green-700 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}