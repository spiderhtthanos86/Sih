// src/components/DisasterNews.jsx
import React from "react";

const newsData = [
  {
    id: 1,
    title: "Earthquake Alert in Delhi NCR",
    date: "14 Sept 2025",
    description:
      "A mild earthquake of magnitude 4.2 was recorded. Citizens are advised to stay calm, move to open areas, and follow safety protocols.",
    category: "Earthquake",
  },
  {
    id: 2,
    title: "Flood Warning in Assam",
    date: "13 Sept 2025",
    description:
      "Due to heavy rainfall, the Brahmaputra river has crossed danger levels. Evacuation centers are open in Guwahati and nearby areas.",
    category: "Flood",
  },
  {
    id: 3,
    title: "Hurricane Preparedness Drive",
    date: "10 Sept 2025",
    description:
      "The government is distributing emergency kits to coastal regions. Citizens are requested to keep radios and flashlights ready.",
    category: "Hurricane",
  },
];

export default function News() {
  return (
    <div className="p-6 bg-[#0f223d] min-h-screen">
      <h2 className="text-2xl font-bold text-white mb-6">News & Updates</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="bg-[#1a2f4d] rounded-xl p-5 shadow-md hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-orange-400">
              {news.title}
            </h3>
            <p className="text-sm text-gray-400 mb-2">{news.date}</p>
            <p className="text-white mb-3">{news.description}</p>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-700 text-gray-200">
              {news.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
