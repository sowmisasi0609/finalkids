import React from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <main className="min-h-screen text-[#03194F]">
      {/* --- HERO SECTION --- */}
      <section className="bg-white text-center py-16 px-4">
        <h1 className="text-3xl md:text-4xl font-semibold text-[#1C4E8E] mb-2">
          Start Your Free Trial Now!
        </h1>
        <p className="font-thin max-w-2xl mx-auto">
          Sign up now to claim your FREE 7-day trial of KidsReading Gold!
        </p>
      </section>

      {/* --- FORM SECTION (Light Blue) --- */}
      <section className="bg-[#C7EBFF] py-12 flex justify-center">
        <div className="w-full max-w-md px-6 text-center">
          {/* Buttons */}
          <button className="w-full bg-white border border-gray-300 rounded-full py-3 mb-4 flex items-center justify-center gap-2 font-semibold hover:bg-gray-100 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            SIGN UP WITH GOOGLE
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

          {/* --- FORM INPUTS (Equal Width Fields) --- */}
          <form className="space-y-4">
            {/* First + Last Name Row */}
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="First Name"
                className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
              />
            </div>

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-[#03194F] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#032B7A]"
            />

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold rounded-md py-3 mt-4 transition"
            >
              GET STARTED
            </button>
          </form>

          {/* Footer Text */}
          <p className="text-md mt-6 font-thin">
            By continuing, you agree to our{" "} <br />
            <span className="font-bold underline cursor-pointer">
              Terms of service
            </span>{" "}
            and{" "}
            <span className="font-bold underline cursor-pointer">
              Privacy policy
            </span>.
          </p>

          <p className="text-md mt-4 font-thin">
            Already have a KidsReading account?{" "}
            <Link
              to="/login"
              className="font-thin hover:underline"
            >
              Log In Here
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
