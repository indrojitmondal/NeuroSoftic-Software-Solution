import React from 'react';
import { FaFacebook, FaLinkedin, FaSkype, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { IoCallSharp, IoMailSharp } from "react-icons/io5";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-[999] transition-all duration-300 bg-white shadow-md">
      <div className="bg-[#0a2540] text-white py-2">
        <div className="w-[90%]  mx-auto flex  md:flex-row justify-between items-center  ">

          {/* Social Icons */}
          <div className="flex space-x-2 text-lg">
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
              href="https://www.linkedin.com/company/neurosoftic-software-solution/posts/?feedView=all" // replace with actual link
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=8801996105020&text&context=Afd2AKyovyZ7tVRn-B_BkQKcccZ5XcYqlufnp7NogYZYwQhDnCtls-H6tHgh2X2TKHbvFOsqrXx7Gh5SfQzEpsgV0c2gthfnGkkAUswL_2-wFagfztRfVFXMxTcV-mzpDniadbjHSASXw_yP8U6XeHqlSg&source&app=facebook" // replace with actual link
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-red-400 cursor-pointer"
            >
              <FaWhatsapp />
            </a>
            
          </div>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row md:space-x-6 text-sm sm:text-base md:text-base text-right space-y-1 md:space-y-0">
            <div className="md:flex hidden ml-2 items-center gap-1 ">
              <IoMailSharp className="text-lg" />
              <a href="mailto:neurosoftic@gmail.com" className="hover:underline">
                neurosoftic@gmail.com
              </a>
            </div>
            <div className="flex ml-2 md:ml-4 items-center ">
              <IoCallSharp className="text-lg" />
              <a href="tel:+8801996105020" className="hover:underline">
              +8801865613084
              </a>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
