import React, { useState, useEffect } from "react";

// ✅ Import local images (Laptop/Desktop)
import volcano from "../assets/l1.png";
import tornado from "../assets/l2.jpeg";
import cyclone from "../assets/l3.jpeg";

// ✅ App images (Mobile)
import app1 from "../assets/l4.jpg";
import app2 from "../assets/l3.jpeg";
import app3 from "../assets/l3.jpeg";

const laptopImages = [volcano, tornado, cyclone];
const appImages = [app1, app2, app3];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // ✅ Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const images = isMobile ? appImages : laptopImages;

  // ✅ Auto change image every 2 sec
  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      2000
    );
    return () => clearInterval(timer);
  }, [images]);

  // ✅ Swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].clientX;
    if (touchStartX - touchEndX > 50) {
      // swipe left → next image
      setIndex((prev) => (prev + 1) % images.length);
    }
    if (touchEndX - touchStartX > 50) {
      // swipe right → previous image
      setIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const currentImage = images[index];

  return (
    <div
      className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px] overflow-hidden rounded-2xl shadow-xl flex items-center justify-center bg-gradient-to-r from-gray-50 via-gray-100 to-gray-200"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={currentImage}
        alt="disaster"
        className="w-full h-full object-cover sm:object-cover md:object-contain p-2 sm:p-3 md:p-4 transition-all duration-500"
      />

      {/* Dots indicator */}
      <div className="absolute bottom-3 w-full flex justify-center space-x-1 sm:space-x-2">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition ${
              i === index ? "bg-orange-500 scale-110" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
