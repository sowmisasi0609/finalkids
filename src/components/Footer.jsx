import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookSquare,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-[#03194F] text-gray-300 text-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div>
          <h5 className="text-[#3F7ED0] text-lg font-semibold mb-3">Kids Reading</h5>
          <ul className="space-y-1 font-bold text-lg">
            <li>About us</li>
            <li>Library</li>
            <li>Pricing</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h5 className="text-[#3F7ED0] text-lg font-semibold mb-3">Help</h5>
          <ul className="space-y-1 font-bold text-lg">
            <li>Support & FAQ</li>
            <li>Terms of service</li>
            <li>Privacy</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h5 className="text-[#3F7ED0] text-lg font-semibold mb-3">Social Media</h5>
          <div className="flex items-center gap-6 text-4xl">
            <FontAwesomeIcon icon={faFacebookSquare} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faYoutube} />
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
    <div className="border-t-2 border-white/10 w-4/5 mx-auto mt-6">
  <div className="max-w-7xl mx-auto px-6 md:px-10 py-4">
    <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-white text-center">
      {["Copyright", "Terms of Service", "Privacy", "Blog", "Patent"].map((item, index) => (
        <span
          key={index}
          className="font-extrathin hover:underline hover:underline-offset-4 hover:decoration-white cursor-pointer transition-all duration-200"
        >
          {item}
        </span>
      ))}
    </div>
  </div>
</div>

    </footer>
  );
}
