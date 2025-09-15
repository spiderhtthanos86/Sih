import React, { useEffect, useState } from "react";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    // Load scores from localStorage or use mock users
    const scores = JSON.parse(localStorage.getItem("scores")) || {};

    const defaultUsers = {
      "krishna@example.com": 1250,
      "anita@example.com": 1100,
      "rahul@example.com": 950,
      "meera@example.com": 800,
      "sita@example.com": 750,
      "arjun@example.com": 700,
      "deepak@example.com": 650,
      "rekha@example.com": 600,
      "vishal@example.com": 550,
      "amit@example.com": 500,
      "tina@example.com": 450,
    };

    const mergedScores = { ...defaultUsers, ...scores };

    const leaderboardData = Object.entries(mergedScores)
      .map(([email, score]) => ({ email, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Top 10

    setLeaderboard(leaderboardData);
  }, []);

  const getRankColor = (rank) => {
    if (rank === 0) return "text-yellow-400"; // 🥇 Gold
    if (rank === 1) return "text-gray-300";   // 🥈 Silver
    if (rank === 2) return "text-orange-400"; // 🥉 Bronze
    return "text-white";
  };

  return (
    <div className="bg-[#0f223d] p-4 md:p-6 rounded-2xl shadow-lg max-w-sm sm:max-w-md mx-auto">
      <h3 className="text-lg sm:text-xl md:text-2xl text-white font-bold mb-4 text-center">
        🏆 Leaderboard
      </h3>
      <ul className="divide-y divide-gray-700">
        {leaderboard.map((user, index) => (
          <li
            key={user.email}
            className="flex justify-between items-center py-2 px-2 sm:px-3 rounded-lg hover:bg-[#1a335a] transition"
          >
            <span
              className={`truncate text-sm sm:text-base font-medium ${getRankColor(
                index
              )}`}
            >
              {index + 1}. {user.email}
            </span>
            <span className="text-green-400 font-bold text-sm sm:text-base">
              {user.score}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
