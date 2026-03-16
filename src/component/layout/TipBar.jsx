import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaSearch,
} from "react-icons/fa";

const TipBar = () => {
  return (
    <nav className="w-full bg-primary-50 text-white py-2">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-2 text-sm">
        <div className="hidden md:flex lg:flex items-center gap-6">
          <a href="" className="flex items-center gap-4">
            <FaPhone size={16} /> +923158212979
          </a>

          <a
            href="mailto:info@sastadarzi.com"
            className="flex items-center gap-4"
          >
            <FaEnvelope size={16} /> info@sastadarzi.com
          </a>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <FaSearch className="cursor-pointer ml-auto hidden md:flex lg:flex hover:text-primary-100" />

          <FaInstagram
            size={18}
            className="cursor-pointer hover:text-primary-100"
          />
          <FaTiktok
            size={16}
            className="cursor-pointer hover:text-primary-100"
          />
          <FaLinkedinIn
            size={18}
            className="cursor-pointer hover:text-primary-100"
          />
          <FaFacebookF
            size={18}
            className="cursor-pointer hover:text-primary-100"
          />
        </div>
        <FaSearch className="cursor-pointer   flex  md:hidden lg:hidden hover:text-primary-100" />
      </div>
    </nav>
  );
};

export default TipBar;
