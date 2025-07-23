import React from 'react';
import { FaFacebook, FaLinkedin, FaSkype, FaXTwitter } from "react-icons/fa6";
import { IoCallSharp, IoMailSharp } from "react-icons/io5";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-[999] transition-all duration-300 bg-white shadow-md">
      <div className="bg-[#0a2540] text-white py-2">
        <div className="w-[90%] max-w-7xl mx-auto flex  md:flex-row justify-between items-center  ">

          {/* Social Icons */}
          <div className="flex space-x-2 text-xl">
            <a
              href="https://www.facebook.com/neurosoftic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.linkedin.com/company/neurosoftic" // replace with actual link
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/neurosoftic" // replace with actual link
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaXTwitter />
            </a>
            <a
              href="skype:neurosoftic?chat" // skype link example
              aria-label="Skype"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaSkype />
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex  md:flex-row md:space-x-6 text-sm sm:text-base md:text-lg text-right space-y-1 md:space-y-0">
            <div className="flex items-center gap-1 ">
              <IoMailSharp className="text-lg" />
              <a href="mailto:neurosoftic@gmail.com" className="hover:underline">
                neurosoftic@gmail.com
              </a>
            </div>
            <div className="flex ml-4 items-center gap-1">
              <IoCallSharp className="text-lg" />
              <a href="tel:+8801996105020" className="hover:underline">
                +8801996105020
              </a>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
