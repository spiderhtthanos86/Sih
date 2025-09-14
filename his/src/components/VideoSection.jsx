 
    
import React from "react";

// Replace img with video links (YouTube embed or MP4)
const videos = [
    {
        title: "Understanding Earthquakes",
        url: "https://www.youtube.com/embed/dJpIU1rSOFY",
      },
     
      
    {
        title: "Understanding Earthquakes",
        url: "https://www.youtube.com/embed/dJpIU1rSOFY",
      },
      
    {
        title: "Understanding Earthquakes",
        url: "https://www.youtube.com/embed/dJpIU1rSOFY",
      },
      

  {
    title: "Understanding Earthquakes",
    url: "https://www.youtube.com/embed/dJpIU1rSOFY",
  },
  {
    title: "Tsunami Explained",
    url: "https://www.youtube.com/embed/e8_Ntp2QG1U",
  },
  {
    title: "Surviving a Hurricane",
    url: "https://www.youtube.com/embed/oU96rX4WJYc",
  },
  {
    title: "Flood Safety Tips",
    url: "https://www.youtube.com/embed/pR1C3t4qYpA",
  },
];

export default function VideoSection() {
    return (
        <div className="w-full mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-white">Videos</h2>
    
          {/* Full width responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {videos.map((video, i) => (
              <div
                key={i}
                className="bg-[#132a4b] rounded-lg overflow-hidden shadow-md w-full flex flex-col"
              >
                {/* 16:9 video */}
                <div className="relative w-full aspect-video">
                  <iframe
                    src={video.url}
                    title={video.title}
                    className="absolute top-0 left-0 w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
    
                <div className="p-3 flex-grow">
                  <h3 className="text-base font-medium text-white">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
    );    
}
