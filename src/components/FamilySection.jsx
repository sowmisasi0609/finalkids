import React from "react";
import familyImg from "../assets/images/family.svg";
export default function FamilySection() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h3 className="text-[#032763] text-2xl md:text-3xl font-bold">Give the whole family the gift of <br />reading</h3>
          <p className="mt-4 text-gray-600 max-w-lg">
            When you sign up for a Readeo Gold Family Plan, you can <br />share your gold benefits with four others — who will all <br /> have access to our entire library. Kids can explore <br /> countless stories on their own or with you <br />during your next BookChat.
          </p>
          <button className="mt-6 bg-[#F56B2A] px-5 py-2 rounded-md text-white font-semibold">GET THE FAMILY PLAN</button>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img src={familyImg} alt="family" className="w-[260px] md:w-[360px]" />
        </div>
      </div>
    </section>
  );
}
