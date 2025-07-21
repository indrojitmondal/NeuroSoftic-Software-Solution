import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaSkype, FaTwitter, FaXTwitter } from 'react-icons/fa6';


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo + Description */}
        <div>
          <img src="/logo.jpg" alt="logo" className="w-24 mb-4" />
          <p className="text-sm text-gray-400">
            Empowering your business with cutting-edge digital solutions.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook"> <FaFacebook></FaFacebook></a>

            <a href="#" aria-label="LinkedIn"> <FaLinkedin></FaLinkedin> </a>
            <a href="#" aria-label="Twitter"> <FaXTwitter></FaXTwitter> </a>
            <a href="#" aria-label="Skype"><FaSkype></FaSkype></a>
          </div>
        </div>

            {/* Services */}
            <div>
          <h3 className="text-lg font-semibold mb-2">Services</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#">Web Development</a></li>
            <li><a href="#">Mobile Apps</a></li>
            <li><a href="#">UI/UX Design</a></li>
            <li><a href="#">Branding</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

    

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Sitemap</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Neurosoftic Software Solution. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
