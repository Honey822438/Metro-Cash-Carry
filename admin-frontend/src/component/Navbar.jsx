import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, User, Settings, ClipboardList } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("userRole");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md border-b-2 border-metroYellow">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/admin" className="flex items-center space-x-2">
            <div className="bg-metroYellow text-metroBlue font-black text-2xl px-3 py-1 rounded italic">
              METRO
            </div>
            <span className="font-bold text-sm tracking-widest text-gray-400">ADMIN PANEL</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center space-x-6">
            {token && userRole === "ADMIN" ? (
              <>
                <Link to="/admin" className="flex items-center hover:text-metroYellow transition">
                  <Settings className="w-6 h-6 mr-1" />
                  <span className="hidden sm:inline">Products</span>
                </Link>
                <Link to="/admin/orders" className="flex items-center hover:text-metroYellow transition">
                  <ClipboardList className="w-6 h-6 mr-1" />
                  <span className="hidden sm:inline">All Orders</span>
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
              <Link to="/login" className="flex items-center hover:text-metroYellow transition">
                <User className="w-6 h-6 mr-1" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
