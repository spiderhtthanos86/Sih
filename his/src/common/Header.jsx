import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const email = localStorage.getItem("userEmail");

    if (loggedIn === "true" && email) {
      setIsLoggedIn(true);
      setUserEmail(email);
    }
  }, []);

  return (
    <nav className="bg-[#0f223d] text-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-red-500 flex-shrink-0">
          🌪️ Natural Disaster
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <Link
              to="/"
              className="text-red-500 hover:text-orange-400 transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/videos"
              className="text-red-500 hover:text-orange-400 transition"
            >
              Videos
            </Link>
          </li>
          <li>
            <Link
              to="/news"
              className="text-red-500 hover:text-orange-400 transition"
            >
              News & Updates
            </Link>
          </li>
          <li>
            <Link
              to="/quiz"
              className="text-red-500 hover:text-orange-400 transition"
            >
              Test Your Knowledge
            </Link>
          </li>
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-md text-black w-40"
          />
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-md font-semibold">
            About Us
          </button>
          {isLoggedIn ? (
            <Link
              to="/profile"
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md font-semibold text-white"
            >
              Profile
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md font-semibold text-white"
            >
              profile
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Content */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f223d] px-4 pb-4 space-y-4">
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="block text-red-400 hover:text-orange-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/videos"
                className="block text-red-400 hover:text-orange-300"
              >
                Videos
              </Link>
            </li>
            <li>
              <Link
                to="/news"
                className="block text-red-400 hover:text-orange-300"
              >
                News & Updates
              </Link>
            </li>
            <li>
              <Link
                to="/quiz"
                className="block text-red-400 hover:text-orange-300"
              >
                Test Your Knowledge
              </Link>
            </li>
          </ul>

          <div className="flex flex-col space-y-3 mt-4">
            
             {isLoggedIn ? (
              <Link
                to="/profile"
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md font-semibold text-white text-center"
              >
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md font-semibold text-white text-center"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
