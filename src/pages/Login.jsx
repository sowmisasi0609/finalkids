import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const handleStartReading = (e) => {
    e.preventDefault();
    navigate("/library"); // ✅ Go back to Library.jsx
  };

  return (
    <main className="min-h-screen text-[#03194F]">
      {/* --- HERO SECTION (White) --- */}
      <section className="bg-white text-center py-16 px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1C4E8E] mb-2">
          Start Your Free Trial Now!
        </h1>
        <p className=" max-w-2xl mx-auto font-thin">
          Sign up now to claim your FREE 7-day trial of KidsReading Gold!
        </p>
      </section>

      {/* --- FORM SECTION (Light Blue) --- */}
      <section className="bg-[#C7EBFF] py-12 flex justify-center">
        <div className="w-full max-w-md bg-[#C7EBFF] px-6 text-center">
          {/* --- Social Buttons --- */}
          <button className="w-full bg-white border border-gray-300 rounded-full py-3 mb-4 flex items-center justify-center gap-2 font-semibold hover:bg-gray-100 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            CONTINUE WITH GOOGLE
          </button>

          <button className="w-full bg-black text-white rounded-full py-3 mb-6 flex items-center justify-center gap-2 font-semibold hover:bg-gray-900 transition">
            <i className="fab fa-apple text-xl"></i>
            CONTINUE WITH APPLE
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 my-4">
            <hr className="flex-grow border-[#03224F]/30" />
            <span className="text-sm text-[#03224F]/70">or</span>
            <hr className="flex-grow border-[#03224F]/30" />
          </div>

          {/* --- LOGIN FORM --- */}
          <form className="space-y-4" onSubmit={handleStartReading}>
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
            />

            {/* --- Dynamic Hover Button --- */}
            <button
              type="submit"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="w-full bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold rounded-md py-3 mt-6 transition-all duration-300"
            >
              {hovered ? "GET STARTED FOR FREE" : "START READING"}
            </button>
          </form>

          {/* --- Footer Text --- */}
          <p className="text-lg mt-6 font-thin ">
            By continuing, you agree to our{" "} <br />
            <span className="font-bold underline cursor-pointer">
              Terms of service
            </span>{" "}
            and{" "}
            <span className="font-bold underline cursor-pointer">
              Privacy policy
            </span>
          </p>

          <p className="text-lg mt-4 font-thin">
            Need help Logging in?{" "}
            <span className="font-bold cursor-pointer ">
              Click here
            </span>
          </p>

          <p className="text-lg mt-2 font-thin">
            New to KidsReading?{" "}
            <Link
              to="/signup"
              className="font-bold cursor-pointer underline"
            >
              SIGN UP
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
