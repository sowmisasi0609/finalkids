import React from "react";
import { useNavigate } from "react-router-dom";
import plan1 from "../assets/images/plan1.png";
import plan2 from "../assets/images/plan2.png";
import plan3 from "../assets/images/plan3.png";

export default function Pricing() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen text-[#1C4E8E] bg-white overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="text-center py-16 px-6">
        <h1 className="text-3xl md:text-4xl font-semibold mb-3">
          Enjoy (way) more with KidsReading Gold
        </h1>
        <p className="text-gray-800 text-lg max-w-4xl font-thin mx-auto">
          Take advantage of our Gold Family Plan option to experience all the
          benefits KidsReading has to offer.
        </p>
      </section>

{/* --- PRICING SECTION (Aligned + Elevated Cards) --- */}
<section className="bg-[#C8ECF7] py-20 px-6">
  <div className="max-w-6xl mx-auto">
    {/* Header Row */}
    <div className="grid grid-cols-3 text-center mb-8">
      <div></div>
      <h2 className="text-2xl font-semibold text-[#03224F]">Free Plan</h2>
      <h2 className="text-2xl font-semibold text-[#03224F]">Gold Family Plan</h2>
    </div>

    {/* Table Layout */}
    <div className="grid grid-cols-3 gap-6 items-start">
      {/* --- Left Column: Features --- */}
      <div className="flex flex-col justify-between space-y-12 text-[#03224F] text-lg font-thin pt-8">
        <div>
          <p>BookChat with the ones you love</p>
        </div>

        <div>
          <p>Full Library access</p>
          <p className="text-sm text-[#03224F]/70">
            (over 1,000 books and counting!)
          </p>
        </div>

        <div>
          <p>
            Create customized bookshelves{" "}
            <span className="inline-flex items-center justify-center w-5 h-5 border border-[#03224F] rounded-full text-xs font-bold ml-1">
              i
            </span>
          </p>
        </div>

        <div>
          <p>
            Bookmarks{" "}
            <span className="inline-flex items-center justify-center w-5 h-5 border border-[#03224F] rounded-full text-xs font-bold ml-1">
              i
            </span>
          </p>
        </div>

        <div>
          <p>
            Share Gold with 4 others{" "}
            <span className="inline-flex items-center justify-center w-5 h-5 border border-[#03224F] rounded-full text-xs font-bold ml-1">
              i
            </span>
          </p>
          <p className="text-sm text-[#03224F]/70">
            (They'll have full Gold plan benefits)
          </p>
        </div>
      </div>

      {/* --- Middle Column: Free Plan --- */}
      <div className="relative">
        <div className="bg-white rounded-2xl shadow-lg py-10 px-6 text-center flex flex-col justify-between w-72 mx-auto -mt-6">
          <div className="space-y-10 text-2xl mt-2">
            <p className="text-green-600">✔</p>
            <div>
              <p className="text-gray-700 font-semibold text-lg">Limited</p>
              <p className="text-xs text-gray-400">
                (5 books rotate monthly)
              </p>
            </div>
            <p className="text-red-500">✖</p>
            <p className="text-red-500">✖</p>
            <p className="text-red-500">✖</p>
          </div>

          {/* Price + Button */}
          <div className="mt-10">
            <p className="font-thin text-gray-700 text-xl">FREE</p>
            <p className="text-lg font-bold text-gray-800 mb-4">Forever</p>
            <button className="border-2 border-[#1C4E8E] text-[#03224F] font-semibold py-2 px-8 rounded-md ">
              STAY FREE
            </button>
          </div>
        </div>
      </div>

      {/* --- Right Column: Gold Family Plan --- */}
      <div className="relative">
        <div className="bg-white rounded-2xl shadow-lg py-12 px-6 text-center flex flex-col justify-between w-72 mx-auto -mt-6">
          <div className="space-y-10 text-2xl mt-2">
            <p className="text-green-600">✔</p>
            <p className="text-green-600">✔</p>
            <p className="text-green-600">✔</p>
            <p className="text-green-600">✔</p>
            <p className="text-green-600">✔</p>
          </div>

          {/* Price + Button */}
          <div className="mt-10">
            <p className="font-thin text-gray-700 text-xl">$14.99/monthly</p>
            <p className="text-lg font-bold text-gray-800 mb-4">$99.99/annually</p>
            <button className="w-full bg-[#F56B2A] hover:bg-[#E05F20] text-white font-semibold py-2 rounded-md transition">
              FAMILY GOLD
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>



{/* --- GOLD PLAN PERKS SECTION --- */}
<section className="bg-[#072B61] text-white py-20 px-6">
  <div className="max-w-6xl mx-auto text-center">
    {/* Title */}
    <h2 className="text-3xl md:text-4xl font-bold mb-14">
      Gold Plan Perks
    </h2>

    {/* Perk Cards */}
    <div className="grid md:grid-cols-3 justify-items-center mb-12">
      {/* 1 */}
      <div className="flex flex-col items-center text-center max-w-md">
        <img
          src={plan1}
          alt="Bookshelves"
          className="w-30 mb-6 drop-shadow-lg"
        />
        <h3 className="text-2xl font-semibold mb-2">
          Create customized <br />bookshelves
        </h3>
        <p className="text-lg text-gray-300 leading-relaxed">
          Keep your books organized and on <br />display, using as many shelves as <br />you
          like. Anyone on your Gold <br />Family Plan can access them, too!
        </p>
      </div>

      {/* 2 */}
      <div className="flex flex-col items-center text-center max-w-md">
        <img
          src={plan2}
          alt="Bookmark"
          className="w-30 mb-6 drop-shadow-lg"
        />
        <h3 className="text-2xl font-semibold mb-2">Save your spot</h3>
        <p className="text-lg text-gray-300 leading-relaxed">
          When bedtime cuts your BookChat short, <br />bookmark that spot and jump <br />
          back in later.
        </p>
      </div>

      {/* 3 */}
      <div className="flex flex-col items-center text-center max-w-md">
        <img
          src={plan3}
          alt="Share with family"
          className="w-30 mb-6 drop-shadow-lg"
        />
        <h3 className="text-2xl font-semibold mb-2">
          Share Gold with Family
        </h3>
        <p className="text-lg text-gray-300 leading-relaxed">
          Add up to 4 people on your Gold <br />Family Plan. They'll have the same <br />
          full access to KidsReading as you.
        </p>
      </div>
    </div>

    {/* CTA Button */}
    <button
      onClick={() => navigate("/library")}
      className="bg-[#FF7E42] hover:bg-[#F56B2A] text-white font-semibold py-3 px-8 rounded-md transition shadow-md"
    >
      GET STARTED FOR FREE
    </button>
  </div>
</section>


      {/* --- FAQ SECTION --- */}
      <section className="bg-[#C7EBFF] text-[#03194F] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10">
            Frequently asked questions
          </h2>

          <div className="space-y-3">
            {[
              "What are the benefits of upgrading to a Gold Membership?",
              "What is the difference between a Gold Plan and a Gold Family Plan?",
              "How do I add/remove members to my Gold Family Plan?",
              "Can a Free Member BookChat with a Gold Member?",
              "Is there any sort of time limit or book restraint for reading sessions?",
              "Is a credit card required at signup if I'm signing up for a Free Membership?",
            ].map((q, i) => (
              <div
                key={i}
                className="bg-white rounded-md px-5 py-3 flex items-center justify-between text-left font-medium hover:shadow-md transition"
              >
                <span className="flex items-center gap-3">
                   <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F56B2A] text-white font-extrabold text-lg">
              +
            </span>{" "}
                  {q}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
