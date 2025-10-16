import React from "react";
import schoolVideoBg from "../assets/images/schoolvideobg.png";
import ellipse1 from "../assets/images/Ellipse1.png";
import ellipse2 from "../assets/images/Ellipse2.png";
import ellipse3 from "../assets/images/Ellipse3.png";
import storytimeLaptop from "../assets/images/storytime-laptop.png";
import timeslot from "../assets/images/timeslot.png";
import storybook from "../assets/images/storybook.png";
export default function Schools() {
  return (
    <section className="bg-[#03194F] text-white min-h-screen overflow-hidden">
      {/* --- HERO SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Content */}
        <div className="md:w-1/2">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            Introducing the <br /> Guest Reader <br />Program
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            OurFREEprogram combines video chat <br />technology with over 1,000 interactive,
            digitized <br />books to help volunteers read to their child's class <br />anytime, from anywhere.
            <br />
            <br />
            <span className="text-white font-semibold">
              FREE for Teachers & Volunteers
            </span>
          </p>

          <button className="bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-6 py-3 rounded-md transition duration-300">
            LEARN MORE
          </button>
        </div>

        {/* Right Side — Static Image Only */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={schoolVideoBg}
            alt="Guest Reader Program"
            className=" shadow-2xl w-[320px] h-[200px] md:w-[620px] md:h-[400px] object-cover"
          />
        </div>
      </div>

      {/* --- PROGRAM SECTION --- */}
      <div className="bg-[#03194F] py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">
          How will you use the program?
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-8 px-6">
          {/* Card 1 */}
          <div className="bg-white text-[#03194F] rounded-lg shadow-md p-6 w-full md:w-1/4 transition-transform hover:scale-105">
            <div className="flex flex-col items-center">
              <img
                src={ellipse1}
                alt="Parent"
                className="w-32 h-32 rounded-full -mt-16 mb-4 border-4 border-[#03194F] shadow-lg"
              />
              <h3 className="font-bold text-lg mb-2">I'm a parent/guardian</h3>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Wanting to share this program with <br />my child's class.
              </p>
              <button className="bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-5 py-2 rounded-md">
                SHARE DETAILS
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white text-[#03194F] rounded-lg shadow-md p-6 w-full md:w-1/4 transition-transform hover:scale-105">
            <div className="flex flex-col items-center">
              <img
                src={ellipse2}
                alt="Teacher"
                className="w-32 h-32 rounded-full -mt-16 mb-4 border-4 border-[#03194F] shadow-lg"
              />
              <h3 className="font-bold text-lg mb-2">I'm a teacher</h3>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Excited to use this program in my <br />classroom.
              </p>
              <button className="bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-5 py-2 rounded-md">
                LEARN MORE
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white text-[#03194F] rounded-lg shadow-md p-6 w-full md:w-1/4 transition-transform hover:scale-105">
            <div className="flex flex-col items-center">
              <img
                src={ellipse3}
                alt="Administrator"
                className="w-32 h-32 rounded-full -mt-16 mb-4 border-4 border-[#03194F] shadow-lg"
              />
              <h3 className="font-bold text-lg mb-2">I'm an administrator</h3>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Seeking further information on <br />behalf of my school or district.
              </p>
              <button className="bg-[#F56B2A] hover:bg-[#FF7E42] text-white font-semibold px-5 py-2 rounded-md">
                REACH OUT NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- STEPS SECTION --- */}
      <div className="bg-white text-[#03194F] py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-14">
          Getting started is easy as 1-2-read!
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-12">
          <div className="w-full md:w-1/4">
            <h4 className="bg-[#03194F] text-white inline-block px-4 py-1 rounded-md text-sm font-bold mb-3">
              STEP 1
            </h4>
            <img src={storytimeLaptop} alt="Step 1" className="mx-auto mb-4" />
            <h3 className="font-bold text-2xl">Set up your FREE <br />account</h3>
            <p className="text-md text-gray-600 mt-1">
              Sign up using the Teacher Code on the Guest Reader Program flyer, or in the email from your 
              child's teacher.
            </p>
          </div>

          <div className="w-full md:w-1/4">
            <h4 className="bg-[#03194F] text-white inline-block px-4 py-1 rounded-md text-sm font-bold mb-3">
              STEP 2
            </h4>
            <img  src={timeslot} alt="Step 2" className="mx-auto mb-4" />
            <h3 className="font-bold text-2xl">Choose a timeslot</h3>
            <p className="text-md text-gray-600 mt-1">
              Teachers set the schedule, you pick the available slot between your afternoon meetings — and the book you'd like to read! We'll handle the rest.
            </p>
          </div>

          <div className="w-full md:w-1/4">
            <h4 className="bg-[#03194F] text-white inline-block px-4 py-1 rounded-md text-sm font-bold mb-3">
              STEP 3
            </h4>
            <img src={storybook} alt="Step 3" className="mx-auto mb-4" />
            <h3 className="font-bold text-2xl">Enjoy story time <br />together!</h3>
            <p className="text-md text-gray-600 mt-1">
              While most Volunteer sessions last about 10 minutes, you'll have plenty of time to read, answer questions, and chat with the class.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
