import React, { useState } from "react";

import youtubeVideo from "../assets/images/youtube-video.png";

export default function InfoSection() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <section className="bg-[#A9DBF1]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center gap-8">
        
        {/* LEFT SIDE — Hybrid YouTube Section */}
        <div className="md:w-1/2 flex justify-center md:justify-start">
          <div className="relative w-[320px] md:w-[520px] aspect-video rounded-md overflow-hidden shadow-lg">
            {!playVideo ? (
              // Thumbnail + Play Button
              <div
                className="relative cursor-pointer group"
                onClick={() => setPlayVideo(true)}
              >
                {/* Thumbnail Image */}
                <img
                  src={youtubeVideo}
                  alt="BookChat Video Thumbnail"
                  className="w-full h-full object-cover rounded-md group-hover:opacity-90 transition-all duration-300"
                />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="
                      w-20 h-20 border-4 border-white rounded-full flex items-center justify-center
                      group-hover:bg-[#F56B2A] transition-all duration-300
                    "
                  >
                    {/* White Arrow */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="white"
                      viewBox="0 0 24 24"
                      className="w-8 h-8 ml-1"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ) : (
              // Embedded YouTube Player
              <iframe
                className="w-full h-full rounded-md"
                src="https://www.youtube.com/embed/NoyYHgS0rPY?autoplay=1&mute=1&rel=0&modestbranding=1"
                title="How BookChat Works"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>

        {/* RIGHT SIDE — Text Section */}
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-[#032763] text-2xl md:text-3xl font-bold">
            How does BookChat work?
          </h3>
          <p className="mt-4 text-gray-700 max-w-lg">
            All you need is a high-speed internet connection, webcam, <br />
            and Readeo account. Easily access BookChat on an <br />
            internet browser with your PC, laptop, or tablet—and let <br /> the
            stories begin.
          </p>
          <button className="mt-6 bg-[#F56B2A] hover:bg-[#FF7E42] px-5 py-2 rounded-md text-white font-semibold transition-all duration-300">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
}

