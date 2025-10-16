import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// ✅ Import your book pages from src/assets
import page1 from "../assets/images/page1.png";
import page2 from "../assets/images/page2.png";
import page3 from "../assets/images/page3.png";
import page4 from "../assets/images/page4.png";
import page5 from "../assets/images/page5.png";

export default function BookReader() {
  const navigate = useNavigate();

  const pages = [page1, page2, page3, page4, page5];
  const [currentPage, setCurrentPage] = useState(0);

  // ✅ Loop forward — if last page, go back to first
  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % pages.length);
  };

  // ✅ Loop backward — if first page, go to last
  const prevPage = () => {
    setCurrentPage((prev) =>
      prev === 0 ? pages.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#BBD8FF]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50">
        <Navbar />
      </header>

      {/* Main Book Area */}
      <main className="flex-grow flex flex-col items-center justify-center relative py-10">
        {/* Exit Button */}
        <button
          onClick={() => navigate("/library")}
          className="absolute top-4 right-6 bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-5 py-2 rounded-md"
        >
          EXIT
        </button>

        {/* Previous Arrow */}
        <button
          onClick={prevPage}
          className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 bg-[#032B7A] text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl"
        >
          ‹
        </button>

        {/* Book Page — No Border, No Rounded Corners */}
        <img
          src={pages[currentPage]}
          alt={`Book Page ${currentPage + 1}`}
          className="w-[90%] md:w-[60%] h-auto object-contain shadow-none border-none rounded-none"
        />

        {/* Next Arrow */}
        <button
          onClick={nextPage}
          className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 bg-[#032B7A] text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl"
        >
          ›
        </button>
      </main>

      {/* Sticky Footer */}
      <footer className="sticky bottom-0 z-40">
        <Footer />
      </footer>
    </div>
  );
}