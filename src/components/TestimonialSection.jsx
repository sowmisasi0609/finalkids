import React from "react";
import dailycandy from "../assets/images/dailycandy.png";
import aarp from "../assets/images/aarp.png";
import military from "../assets/images/military.png";
export default function TestimonialSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {/* Left Side - Testimonial */}
      <div className="bg-[#A81B3A] flex flex-col justify-center items-center py-20 px-6 md:px-12 relative">
        <div className="bg-[#7B0F2A] p-8 md:p-10 rounded-md max-w-lg text-center relative">
          <p className="text-white font-semibold text-xl leading-relaxed">
            “This morning my grandson woke <br />up and said he wanted to read with <br />
            Gramma BEFORE he went outside <br />to play! He always thanks me for <br />
            reading to him. Thank you for a <br />wonderful app!”
          </p>
          <p className="mt-6 italic text-white/80 text-right">— Nadine B.</p>

          {/* Triangle Pointer */}
          <div className="absolute left-1/2 -bottom-4 transform -translate-x-1/2 w-0 h-0 border-l-[16px] border-r-[16px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#7B0F2A]"></div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <span className="w-4 h-4 bg-white rounded-full"></span>
          <span className="w-4 h-4 bg-[#5B0D1F] rounded-full"></span>
          <span className="w-4 h-4 bg-[#5B0D1F] rounded-full"></span>
          <span className="w-4 h-4 bg-[#5B0D1F] rounded-full"></span>
        </div>
      </div>

      {/* Right Side - Logos */}
      <div className="bg-[#7B0F2A] flex flex-col justify-center items-center text-center py-20 px-6 md:px-12">
        <h4 className="text-2xl font-semibold mb-10 text-white">
          Rave reviews for Readeo&apos;s BookChat
        </h4>
        <div className="flex flex-wrap justify-center gap-14 items-center">
          <div className="flex items-center justify-center w-40 h-14">
            <img
              src={dailycandy}
              alt="DailyCandy"
              className="max-h-10 md:max-h-12 object-contain brightness-0 invert opacity-100"
            />
          </div>
          <div className="flex items-center justify-center w-40 h-14">
            <img
               src={aarp}
              alt="AARP"
              className="max-h-10 md:max-h-12 object-contain brightness-0 invert opacity-100"
            />
          </div>
          <div className="flex items-center justify-center w-40 h-14">
            <img
              src={military}
              alt="Military.com"
              className="max-h-10 md:max-h-12 object-contain brightness-0 invert opacity-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}