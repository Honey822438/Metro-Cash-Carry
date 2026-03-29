import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, Search, Package } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <nav className="bg-metroBlue text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-metroYellow text-metroBlue font-black text-3xl px-3 py-1 rounded italic">
              METRO
            </div>
            <span className="font-bold text-sm tracking-widest hidden sm:block">CASH & CARRY</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-white text-gray-900 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-metroYellow"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center space-x-6">
            {token ? (
              <>
                <Link to="/orders" className="flex items-center hover:text-metroYellow transition">
                  <Package className="w-6 h-6 mr-1" />
                  <span className="hidden sm:inline">Orders</span>
                </Link>
                <Link to="/cart" className="flex items-center hover:text-metroYellow transition">
                  <ShoppingCart className="w-6 h-6 mr-1" />
                  <span className="hidden sm:inline">Cart</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center hover:text-metroYellow transition"
                >
                  <LogOut className="w-6 h-6 mr-1" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex items-center hover:text-metroYellow transition">
                  <User className="w-6 h-6 mr-1" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="bg-metroYellow text-metroBlue px-4 py-2 rounded font-bold hover:bg-yellow-400 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
