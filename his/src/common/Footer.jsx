import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0f223d] text-gray-300 py-8">
       {/* 🚨 Big Chatbot CTA Section */}
       <div className="bg-red-600 text-white text-center mt-12 py-6 px-4 rounded-lg shadow-lg mx-6 md:mx-12">
        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          🚨 Need Urgent Help?
        </h3>
        <p className="mb-4 text-lg">
          Our chatbot is available 24/7 to assist you during natural disasters.
        </p>
        <Link
          to="/chatbot"
          className="inline-block bg-white text-red-600 font-semibold px-6 py-3 rounded-full text-lg shadow hover:bg-gray-100 transition"
        >
          💬 Ask Our Chatbot Now
        </Link>
      </div>
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-3">
            🌪️ Natural Disaster
          </h2>
          <p className="text-sm">
            Stay informed with the latest disaster news, watch awareness videos, 
            and test your knowledge to stay prepared.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-red-500 mb-3">Quick Links</h3>
          <ul className="space-y-2">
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
          <h3 className="text-lg font-semibold text-red-500 mb-3">Contact</h3>
          <p>
            Email:{" "}
            <span className="hover:text-orange-400 cursor-pointer">
              support@disaster.com
            </span>
          </p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: New Delhi, India</p>
        </div>
      </div>

     

      {/* Bottom line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Natural Disaster. All Rights Reserved.
      </div>
    </footer>
  );
}
