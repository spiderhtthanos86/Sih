// src/components/DisasterVideos.jsx
import React, { useState } from "react";

const videoData = [
  {
    id: 1,
    title: "What is an Earthquake?",
    type: "Earthquake",
    url: "https://www.youtube.com/embed/dJpIU1rSOFY",
  },
  {
    id: 2,
    title: "Earthquake Safety Tips",
    type: "Earthquake",
    url: "https://www.youtube.com/embed/AY72l2bZ4pQ",
  },
  {
    id: 3,
    title: "Understanding Floods",
    type: "Flood",
    url: "https://www.youtube.com/embed/nH10M0ZL4vs",
  },
  {
    id: 4,
    title: "Hurricane Preparedness",
    type: "Hurricane",
    url: "https://www.youtube.com/embed/Zj7ct0T6R8Y",
  },
];

export default function DisasterVideos() {
  const [selectedType, setSelectedType] = useState("All");

  const disasterTypes = ["All", ...new Set(videoData.map((v) => v.type))];

  const filteredVideos =
    selectedType === "All"
      ? videoData
      : videoData.filter((v) => v.type === selectedType);

  return (
    <div className="p-6 bg-[#0f223d] min-h-screen">
      <h2 className="text-2xl font-bold text-white mb-4">Videos</h2>

      {/* Filter Buttons */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {disasterTypes.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-lg ${
              selectedType === type
                ? "bg-orange-500 text-white"
                : "bg-gray-700 text-gray-200 hover:bg-gray-600"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            className="bg-[#1a2f4d] rounded-xl shadow-md overflow-hidden"
          >
            <iframe
              src={video.url}
              title={video.title}
              className="w-full h-56"
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">{video.title}</h3>
              <p className="text-sm text-gray-400">{video.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
