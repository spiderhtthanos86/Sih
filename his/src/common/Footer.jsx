import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0f223d] text-gray-300 pt-6 sm:pt-8">
      {/* 🚨 Chatbot CTA */}
      <div className="bg-red-600 text-white text-center mx-3 sm:mx-6 md:mx-12 py-5 px-4 rounded-xl shadow-lg mb-6 sm:mb-8">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
          🚨 Need Urgent Help?
        </h3>
        <p className="mb-4 text-sm sm:text-base md:text-lg">
          Our chatbot is available 24/7 to assist you during natural disasters.
        </p>
        <Link
          to="/chatbot"
          className="block sm:inline-block w-full sm:w-auto bg-white text-red-600 font-semibold px-6 py-3 rounded-full text-base shadow hover:bg-gray-100 transition transform hover:scale-105"
        >
          💬 Ask Our Chatbot Now
        </Link>
      </div>

      {/* Main Footer Grid */}
      <div className="container mx-auto px-3 sm:px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {/* Left: Logo & About */}
        <div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-red-500 mb-2 sm:mb-3">
            🌪️ Natural Disaster
          </h2>
          <p className="text-xs sm:text-sm md:text-base leading-relaxed">
            Stay informed with the latest disaster news, watch awareness videos,
            and test your knowledge to stay prepared.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-red-500 mb-2 sm:mb-3">
            Quick Links
          </h3>
          <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base">
            <li>
              <Link to="/" className="hover:text-orange-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/videos" className="hover:text-orange-400 transition">
                Videos
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-orange-400 transition">
                News & Updates
              </Link>
            </li>
            <li>
              <Link to="/quiz" className="hover:text-orange-400 transition">
                Test Your Knowledge
              </Link>
            </li>
          </ul>
        </div>

        {/* Right: Contact */}
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-red-500 mb-2 sm:mb-3">
            Contact
          </h3>
          <p className="text-sm sm:text-base">
            Email:{" "}
            <span className="hover:text-orange-400 cursor-pointer">
              support@disaster.com
            </span>
          </p>
          <p className="text-sm sm:text-base">Phone: +91 98765 43210</p>
          <p className="text-sm sm:text-base">Location: New Delhi, India</p>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-3 sm:pt-4 text-center text-xs sm:text-sm text-gray-400">
        © {new Date().getFullYear()} Natural Disaster. All Rights Reserved.
      </div>
    </footer>
  );
}
