import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  // Fake user data
  const users = [
    { email: "admin@example.com", password: "admin123" },
    { email: "user@example.com", password: "123" },
  ];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setError("");

      // Save login state in localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", user.email);

      // Redirect to profile page
      navigate("/profile", { state: { email: user.email } });
    } else {
      setError("❌ Invalid email or password.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[#0f223d] px-4">
      <div className="bg-[#112b45] p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-sm sm:max-w-md border border-gray-700">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 text-orange-400">
          🔐 Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-gray-200">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-600 rounded-lg px-3 py-2 bg-[#0f223d] text-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm sm:text-base"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-200">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-600 rounded-lg px-3 py-2 bg-[#0f223d] text-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm sm:text-base"
              placeholder="Enter your password"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold transition text-sm sm:text-base"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
