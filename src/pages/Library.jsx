import React from "react";
import { useNavigate } from "react-router-dom";

export default function Library() {
  const navigate = useNavigate();

  const books = [
    { title: "I Like the Rain", img: "src/assets/b0.png" },
    { title: "Kevin and Katie", img: "src/assets/b1.jpg" },
    { title: "Library Lion", img: "src/assets/b2.jpg" },
    { title: "The Universe", img: "src/assets/b3.jpg" },
    { title: "Ricky", img: "src/assets/b4.jpg" },
    { title: "The Wooden Camel", img: "src/assets/b5.jpg" },
    { title: "Little White Fish", img: "src/assets/b6.jpg" },
    { title: "Boats Afloat", img: "src/assets/b7.jpg" },
    { title: "The Moon is La Luna", img: "src/assets/b8.jpg" },
    { title: "Firefighters and What They Do", img: "src/assets/b9.jpg" },
    { title: "Turkey Bowl", img: "src/assets/b10.jpg" },
    { title: "Vivamos la Granja", img: "src/assets/b12.1.jpg" },
    { title: "The Racecar Alphabet", img: "src/assets/b 12.2.jpg" },
    { title: "Cows on a Ship", img: "src/assets/b 12.3.jpg" },
    { title: "For Three Days", img: "src/assets/b 12.4.jpg" },
    { title: "In Great Numbers", img: "src/assets/b15.jpg" },
    { title: "There’s a Dragon in Your Book", img: "src/assets/b16.jpg" },
    { title: "Meet the Family", img: "src/assets/b17.jpg" },
    { title: "They Swim the Seas", img: "src/assets/b18.jpg" },
    { title: "Dinosaurs with Feathers", img: "src/assets/b19.jpg" },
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
