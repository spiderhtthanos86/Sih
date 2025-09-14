import React from "react";
import HeroCarousel from "./components/HeroCarousel";
import VideoSection from "./components/VideoSection";
import NewsUpdates from "./components/NewsUpdates";

export default function Mainpage() {
  return (
    <div className="bg-[#0a1a2f] min-h-screen text-white font-sans">
     
      <HeroCarousel />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-10">
        <div className="md:col-span-2">
          <VideoSection />
        </div>
        <div>
            <NewsUpdates/>
        </div>
      </div>
    </div>
  );
}
