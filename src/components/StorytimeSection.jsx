import React from "react";
import storytimeLaptop from "../assets/images/storytime-laptop.png";
export default function StorytimeSection() {
  return (
    <section className="bg-[#F5F4ED]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 flex justify-center md:justify-start">
          <img src={storytimeLaptop} alt="laptop" className="w-[280px] md:w-[420px]" />
        </div>

        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-[#032763] text-2xl md:text-3xl font-bold">More storytime means more <br />quality time</h2>
          <p className="mt-4 text-gray-600 max-w-lg">
            Our patented BookChat platform makes it easier to <br />capture kids' attention. By combining interactive, digitized <br />books with video chat, BookChat sessions last almost 10 <br />minutes longer than traditional video calls.
          </p>
          <button className="mt-6 bg-[#F56B2A] px-5 py-2 rounded-md text-white font-semibold">SIGN UP FOR FREE</button>
        </div>
      </div>
    </section>
  );
}

