import React from "react";
import booksMap from "../assets/images/books-map.svg";
export default function LibrarySection() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h3 className="text-[#032763] text-2xl md:text-3xl font-bold">A good book can bridge any <br />distance</h3>
          <p className="mt-4 text-gray-600 max-w-lg">
            Stories have the power to bring people together. Visit our <br />ever-growing library of carefully curated titles, and enjoy <br />thousands of books you and your family can explore— <br />anytime, anywhere.
          </p>
          <button className="mt-6 bg-[#F56B2A] px-5 py-2 rounded-md text-white font-semibold">BROWSE THE LIBRARY</button>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img src={booksMap} alt="books map" className="w-[300px] md:w-[360px]" />
        </div>
      </div>
    </section>
  );
}

