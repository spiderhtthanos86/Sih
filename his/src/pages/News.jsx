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
    <div className="p-4 sm:p-6 bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] min-h-screen">
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-orange-400 mb-6">
        📰 News & Updates
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-5">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="bg-[#1f2a44] rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
          >
            <h3 className="text-lg sm:text-xl font-bold text-orange-400 mb-1">
              {news.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-2">{news.date}</p>
            <p className="text-gray-100 mb-3 text-sm sm:text-base leading-relaxed">
              {news.description}
            </p>
            <span className="text-xs sm:text-sm px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium">
              {news.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
