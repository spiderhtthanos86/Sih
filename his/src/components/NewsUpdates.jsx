import React, { useEffect, useState } from "react";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    // Load scores from localStorage or mock users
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
      .slice(0, 10); // ✅ Top 10 only

    setLeaderboard(leaderboardData);
  }, []);

  return (
    <div className="bg-[#0f223d] p-6 rounded-xl shadow-md">
      <h3 className="text-lg text-white mb-4">🏆 Leaderboard</h3>
      <ul>
        {leaderboard.map((user, index) => (
          <li
            key={user.email}
            className="flex justify-between items-center text-white py-2 border-b border-gray-700 last:border-0"
          >
            <span>
              {index + 1}. {user.email}
            </span>
            <span className="text-green-400 font-bold">{user.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
