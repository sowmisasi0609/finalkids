import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const items = [
    { name: "HOME", path: "/" },
    { name: "SCHOOLS", path: "/schools" },
    { name: "LIBRARY", path: "/library" },
    { name: "PRICING", path: "/pricing" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    <header className="bg-[#03194F] text-white px-4 md:px-10 py-1.5 sticky top-0 z-50">
      {/* Outer container */}
      <div className="border-2 border-white/60 rounded-lg px-4 py-1 md:px-8 md:py-1 flex items-center justify-between shadow-sm">
        
        {/* LEFT — Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src={logo} 
              alt="logo"
              className="w-10 h-10 object-contain md:w-12 md:h-12"
            />
          </Link>
        </div>

        {/* RIGHT — Navigation + Login */}
        <div className="flex items-center space-x-6 md:space-x-8">
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8 text-lg font-semibold tracking-wide">
            {items.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`transition-colors duration-200 ${
                  location.pathname === item.path
                    ? "text-[#A9DFED]" // Active link color
                    : "hover:text-blue-400"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* LOGIN BUTTON (Desktop) */}
          <Link
            to="/login"
            className="hidden md:block bg-[#F56B2A] border-2 border-[#F56B2A] text-white px-4 py-1 rounded-md font-semibold hover:bg-[#FF7E42] transition-all duration-200"
          >
            LOGIN
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-xl focus:outline-none"
          >
            <i className={`fas ${open ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-[#03194F] mt-2 border border-white/30 rounded-lg p-4 space-y-3">
          {items.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`block text-white font-semibold transition-colors ${
                location.pathname === item.path
                  ? "text-[#A9DFED]"
                  : "hover:text-blue-400"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* LOGIN BUTTON (Mobile) */}
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="block text-center bg-[#F56B2A] py-2 rounded-md font-semibold hover:bg-[#FF7E42]"
          >
            LOGIN
          </Link>
        </div>
      )}
    </header>
  );
}
