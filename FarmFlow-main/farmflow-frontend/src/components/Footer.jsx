import React from "react";
import logo from "../assets/logo.jpg"; // ✅ import logo

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-6">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
        
        {/* Left: Contact Info */}
        <div className="text-center md:text-left">
          <p>📞 Helpline: +91 98765 43210 | 📧 support@farmflow.com</p>
        </div>

        {/* Right: Logo + Copyright */}
        <div className="flex items-center space-x-3 mt-3 md:mt-0">
          <p>© {new Date().getFullYear()} FarmFlow. All rights reserved.</p>
          <img
            src={logo}
            alt="FarmFlow Logo"
            className="h-12 w-12 object-cover rounded-full" // ✅ bigger & clear
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
