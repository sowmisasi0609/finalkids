import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

import heroTablet from "../assets/images/hero-tablet.png";
export default function Hero() {
  return (
    <section className="bg-[#03194F] text-white px-6 md:px-16 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between overflow-hidden font-inter">
      {/* LEFT SIDE — Text Content */}
      <div className="md:w-1/2 text-center md:text-left flex flex-col justify-center items-center md:items-start space-y-6">
        <h1 className="text-6xl md:text-5xl font-bold leading-tight">
          Read together <br /> from anywhere
        </h1>

        <p className="text-gray-300 text-base md:text-lg max-w-md">
          BookChat™ by Readeo lets you enjoy more time <br /> with the little ones in
          your life, even when you're <br />apart — by combining video chat with over
          1,500 <br />digital kids' books.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center sm:space-x-4 mt-4">
          {/* Primary Button */}
          <button className="bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-8 py-3 rounded-md transition-all duration-300 shadow-md">
            TRY IT FOR FREE
          </button>

          {/* Secondary Button with Play Icon */}
          <button className="mt-3 sm:mt-0 flex items-center px-6 py-3 rounded-md hover:bg-white hover:text-[#03194F] transition-all duration-300 font-semibold">
  <div className="w-6 h-6 mr-3 rounded-full border border-white flex items-center justify-center">
    <FontAwesomeIcon icon={faPlay} className="text-white text-xs group-hover:text-[#03194F] transition-colors duration-300" />
  </div>
  SEE IT IN ACTION
</button>

        </div>
      </div>

      {/* RIGHT SIDE — Tilted Tablet Image */}
      <div className="md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 relative">
        <img
          src={heroTablet}
          alt="Book Chat Tablet"
          className="w-[400px] md:w-[640px] transform rotate-[8deg] translate-x-[40px] -translate-y-[10px] drop-shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition-transform duration-700"
        />

        {/* Soft Glow Behind Image */}
        <div className="absolute -z-10 bg-[#A9DFED] rounded-full blur-3xl opacity-30 w-[480px] h-[480px] md:w-[600px] md:h-[600px] right-[-100px] top-10"></div>
      </div>
    </section>
  );
}
