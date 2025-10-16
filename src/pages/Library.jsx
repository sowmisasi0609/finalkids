import React from "react";
import { useNavigate } from "react-router-dom";
import b0 from "../assets/images/b0.png";
import b1 from "../assets/images/b1.jpg";
import b2 from "../assets/images/b2.jpg";
import b3 from "../assets/images/b3.jpg";
import b4 from "../assets/images/b4.jpg";
import b5 from "../assets/images/b5.jpg";
import b6 from "../assets/images/b6.jpg";
import b7 from "../assets/images/b7.jpg";
import b8 from "../assets/images/b8.jpg";
import b9 from "../assets/images/b9.jpg";
import b10 from "../assets/images/b10.jpg";
import c1 from "../assets/images/c1.jpg";
import c2 from "../assets/images/c2.jpg";
import c3 from "../assets/images/c3.jpg";
import c4 from "../assets/images/c4.jpg";
import c5 from "../assets/images/c5.jpg";
import c6 from "../assets/images/c6.jpg";
import c7 from "../assets/images/c7.jpg";
import c8 from "../assets/images/c8.jpg";
import c9 from "../assets/images/c9.jpg";

export default function Library() {
  const navigate = useNavigate();

  const books = [
   { title: "I Like the Rain", img: b0 },
    { title: "Kevin and Katie", img: b1 },
    { title: "Library Lion", img: b2 },
    { title: "The Universe", img: b3 },
    { title: "Ricky", img: b4 },
    { title: "The Wooden Camel", img: b5 },
    { title: "Little White Fish", img: b6 },
    { title: "Boats Afloat", img: b7 },
    { title: "The Moon is La Luna", img: b8 },
    { title: "Firefighters and What They Do", img: b9 },
    { title: "Turkey Bowl", img: b10 },
    { title: "Vivamos la Granja", img: c1 },
    { title: "The Racecar Alphabet", img: c2 },
    { title: "Cows on a Ship", img: c3 },
    { title: "For Three Days", img: c4 },
    { title: "In Great Numbers", img: c5 },
    { title: "There's a Dragon in Your Book", img: c6 },
    { title: "Meet the Family", img: c7 },
    { title: "They Swim the Seas", img: c8 },
    { title: "Dinosaurs with Feathers", img: c9 },
  ];

  const handleBookClick = (index) => {
    if (index === 0) {
      navigate("/book/i-like-the-rain");
    }
  };

  const handleStartBookChat = () => {
    navigate("/login");
  };

  return (
    <main className="min-h-screen">
      {/* --- White Section (Welcome + Button) --- */}
      <section className="bg-white text-center py-16 px-6 shadow-sm">
        <h1 className="text-3xl md:text-5xl font-bold text-[#03194F]">
          Welcome to our library
        </h1>
        <p className="mt-5 text-gray-700 text-lg mx-auto">
          Explore 1000+ award-winning titles from publishers like Simon & Schuster, Candlewick Press, ABRAMS, and more.
        </p>
        <button
          onClick={handleStartBookChat}
          className="mt-6 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-6 py-4 rounded-md transition"
        >
          START BOOK CHAT
        </button>
      </section>

      {/* --- Pale Blue Section (Books) --- */}
      <section className="bg-[#BBD8FF] py-2">
        {/* --- Dropdown --- */}
        <div className="flex justify-end max-w-7xl mx-auto mb-8 px-6">
          <select
            className="bg-orange-500 text-white px-2 py-2 rounded-md cursor-pointer focus:outline-none"
            defaultValue=""
          >
            <option value="" disabled hidden>
              Age
            </option>
            <option>0-2 yrs</option>
            <option>3-5 yrs</option>
            <option>5-6 yrs</option>
            <option>6-7 yrs</option>
          </select>
        </div>

        {/* --- Book Grid --- */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-8">
          {books.map((book, i) => (
            <div
              key={i}
              onClick={() => handleBookClick(i)}
              className="bg-white shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer "
            >
              <img
                src={book.img}
                alt={book.title}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>

        {/* --- Load More --- */}
        <div className="flex justify-center mt-10">
          <button className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-6 py-2 rounded-md">
            LOAD MORE
          </button>
        </div>
      </section>
    </main>
  );
}
