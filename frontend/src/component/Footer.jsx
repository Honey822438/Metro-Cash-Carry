import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe, Share2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-metroYellow">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About Metro */}
        <div className="space-y-4">
          <div className="bg-metroYellow text-metroBlue font-black text-2xl px-3 py-1 rounded italic w-fit inline-block">
            METRO
          </div>
          <p className="text-sm leading-relaxed">
            Metro Cash & Carry is the leading international specialist in wholesale and food trade. 
            We offer our business customers a wide range of products and customized services.
          </p>
          <div className="flex space-x-4 pt-2">
            <Globe className="w-5 h-5 cursor-pointer hover:text-metroYellow transition" />
            <Share2 className="w-5 h-5 cursor-pointer hover:text-metroYellow transition" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-metroYellow transition">Our Products</Link></li>
            <li><Link to="/orders" className="hover:text-metroYellow transition">Order Tracking</Link></li>
            <li><Link to="/cart" className="hover:text-metroYellow transition">Shopping Cart</Link></li>
            <li><Link to="/login" className="hover:text-metroYellow transition">My Account</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Popular Categories</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-metroYellow cursor-pointer transition">Grains & Pulses</li>
            <li className="hover:text-metroYellow cursor-pointer transition">Oil & Ghee</li>
            <li className="hover:text-metroYellow cursor-pointer transition">Dairy Products</li>
            <li className="hover:text-metroYellow cursor-pointer transition">Cleaning Supplies</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
          <div className="flex items-start space-x-3 text-sm">
            <MapPin className="w-5 h-5 text-metroYellow shrink-0" />
            <span>123 Wholesale Plaza, Commercial Area, Lahore, Pakistan</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <Phone className="w-5 h-5 text-metroYellow shrink-0" />
            <span>+92 (0) 300 123 4567</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <Mail className="w-5 h-5 text-metroYellow shrink-0" />
            <span>support@metro.com.pk</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>© 2026 METRO Cash & Carry Pakistan. All Rights Reserved.</p>
        <div className="mt-4 flex justify-center space-x-4">
          <span className="hover:underline cursor-pointer">Privacy Policy</span>
          <span className="hover:underline cursor-pointer">Terms of Use</span>
          <span className="hover:underline cursor-pointer">Compliance</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
