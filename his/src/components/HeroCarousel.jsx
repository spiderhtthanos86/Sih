import React, { useState, useEffect } from "react";

// ✅ Import local images
import volcano from "../assets/download.png";
import tornado from "../assets/k.jpeg";
import cyclone from "../assets/download.jpeg";
import lava from "../assets/images.jpeg";

const images = [volcano, tornado, cyclone, lava];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 2) % images.length), // move 2 images at a time
      3000
    );
    return () => clearInterval(timer);
  }, []);

  // ✅ Pick 2 images at a time
  const firstImage = images[index];
  const secondImage = images[(index + 1) % images.length];

  return (
    <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-lg flex bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100">
      <img
        src={firstImage}
        alt="disaster"
        className="w-1/2 h-full object-contain p-2"
      />
      <img
        src={secondImage}
        alt="disaster"
        className="w-1/2 h-full object-contain p-2"
      />

      {/* Dots indicator */}
      <div className="absolute bottom-3 w-full flex justify-center space-x-2">
        {Array.from({ length: Math.ceil(images.length / 2) }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition ${
              i === Math.floor(index / 2)
                ? "bg-orange-500 scale-110"
                : "bg-gray-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
