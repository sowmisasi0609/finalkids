import React, { useState } from "react";
import aboutVideo from "../assets/images/aboutvideo.png";
import aboutBook from "../assets/images/aboutbook.svg";
import aboutScreen from "../assets/images/aboutscreen.svg";
export default function About() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      {/* --- SECTION 1: Story Begins with Video --- */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* --- Text Content --- */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1C4E8E]">
            This is how our story begins
          </h2>
          <p className="text-lg font-thin leading-relaxed">
            In 2010, Readeo founder Coby Neuenschwander and his <br />family moved
            1,500 miles away—and quickly realized video <br />calls alone weren't
            enough to keep his son and son's <br />grandparents connected.
          </p>
          <p className="text-lg font-thin leading-relaxed mt-4">
            To bridge the distance, Coby turned to the power of <br />stories.
            Combining beautifully digitized books with video <br />chat technology,
            Readeo launched later that year, and <br />BookChat™ was patented in 2012.
            Since then, Readeo has <br />been committed to fostering the joy of
            reading between <br />loved ones—near and far.
          </p>
        </div>

        {/* --- Video Section (Right Side) --- */}
        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-[320px] md:w-[520px] aspect-video rounded-md overflow-hidden shadow-lg">
            {!playVideo ? (
              // Thumbnail + Play Button
              <div
                className="relative cursor-pointer group"
                onClick={() => setPlayVideo(true)}
              >
                {/* Thumbnail Image */}
                <img
                  src={aboutVideo}
                  alt="BookChat Video Thumbnail"
                  className="w-full h-full object-cover rounded-md group-hover:opacity-90 transition-all duration-300"
                />

                {/* Overlay Tint */}
                <div className="absolute inset-0 bg-black/20 rounded-md"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-20 h-20 border-4 border-white rounded-full flex items-center justify-center
                      group-hover:bg-[#F56B2A] transition-all duration-300"
                  >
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
              // YouTube Video Player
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
      </section>

      {/* --- SECTION 2: Thousands of Books --- */}
      <section className="bg-[#B6DFEA] py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 md:px-12">
          {/* --- Image --- */}
          <div className="flex justify-center">
            <img
              src={aboutBook}
              alt="Book collection"
              className="w-80 md:w-96"
            />
          </div>

          {/* --- Text --- */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1C4E8E]">
              Thousands of books for the <br />whole family
            </h2>
            <p className="text-lg font-thin leading-relaxed">
              BookChat gives families a way to spend quality time <br />together, even
              when they're apart. We are passionate <br />about growing our library
              with high-quality books that <br />educate, entertain, and encourage
              little ones to let their <br />imaginations run wild.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: Screen Time to Storytime --- */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 md:px-12">
          {/* --- Text --- */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1C4E8E]">
              Turn screen time into storytime
            </h2>
            <p className="text-lg font-thin leading-relaxed">
              BookChat lets either side of the video call flip through the <br />
              pages of a picture book easily. This interactive experience <br />
              captures kids' attention longer—which makes it no <br />
              surprise that 90% of Readeo users prefer BookChat over <br />
              other video chat services to connect with their loved ones.
            </p>
          </div>

          {/* --- Image --- */}
          <div className="flex justify-center">
            <img
              src={aboutScreen}
              alt="Family reading together"
              className=" w-full max-w-md"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
