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
    <nav className="bg-[#0f223d] text-white shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="text-2xl sm:text-3xl font-bold text-red-500 flex-shrink-0 transition-transform transform hover:scale-105">
          🌪️ SafeZone
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white focus:outline-none transition-transform transform hover:scale-110"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-8 h-8"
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
        <ul className="hidden md:flex space-x-6 text-lg">
          {["Home", "Videos", "News & Updates", "Test Your Knowledge"].map(
            (item, i) => (
              <li key={i}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(/\s+/g, "")}`}
                  className="text-red-500 hover:text-orange-400 transition-transform transform hover:scale-110"
                >
                  {item}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Right Section (Desktop Only) */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold shadow-lg transition-transform transform hover:scale-105">
            About Us
          </button>
          {isLoggedIn ? (
            <Link
              to="/profile"
              className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold text-white shadow-lg transition-transform transform hover:scale-105"
            >
              Profile
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold text-white shadow-lg transition-transform transform hover:scale-105"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Content */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f223d] px-4 pb-6 space-y-4 animate-fadeIn">
          <ul className="space-y-3 text-lg">
            {["Home", "Videos", "news&updates", "Test Your Knowledge"].map(
              (item, i) => (
                <li key={i}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase().replace(/\s+/g, "")}`}
                    className="block py-3 px-4 rounded-lg text-red-400 hover:text-orange-300 hover:bg-gray-700 transition-transform transform hover:scale-105"
                  >
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="flex flex-col space-y-4 mt-6">
            {isLoggedIn ? (
              <Link
                to="/profile"
                className="bg-green-500 hover:bg-green-600 px-6 py-4 rounded-xl font-semibold text-white text-center text-lg shadow-lg transition-transform transform hover:scale-105"
              >
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                className="bg-red-500 hover:bg-red-600 px-6 py-4 rounded-xl font-semibold text-white text-center text-lg shadow-lg transition-transform transform hover:scale-105"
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
