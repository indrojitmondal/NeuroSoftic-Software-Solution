import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { CiMenuBurger } from 'react-icons/ci';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(prev => !prev);
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="w-[90%] border border-red-500   md:mb-10 mt-16 mx-auto">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div>
          <img src="/logo.jpg" alt="logo" className="w-28 border border-red-600 h-28" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-5 text-xl items-center">
          <NavLink to="/" className="hover:text-blue-600 duration-200">Home</NavLink>
          <NavLink to="/about-us" className="hover:text-blue-600 duration-200">About Us</NavLink>
          <NavLink to="/services" className="hover:text-blue-600 duration-200">Services</NavLink>
          <NavLink to="/projects" className="hover:text-blue-600 duration-200">Projects</NavLink>
          <NavLink to="/apps" className="hover:text-blue-600 duration-200">Apps</NavLink>
          <NavLink to="/products" className="hover:text-blue-600 duration-200">Products</NavLink>
          <NavLink to="/blogs" className="hover:text-blue-600 duration-200">Blogs</NavLink>
          <NavLink
            to="/contact"
            className="ml-4 flex items-center px-4 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition duration-300"
          >
            <p>Contact Us</p>
            <ArrowRight size={18} />
          </NavLink>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden focus:outline-none z-50 text-blue-600"
          aria-label="Toggle Menu"
        >
          {!menuOpen ? (
            <CiMenuBurger size={30} />
          ) : (
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden mt-4 space-y-4 text-xl bg-white rounded-lg shadow-lg p-6 transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <NavLink onClick={handleLinkClick} to="/" className="block hover:text-blue-600 duration-200">Home</NavLink>
        <NavLink onClick={handleLinkClick} to="/about-us" className="block hover:text-blue-600 duration-200">About Us</NavLink>
        <NavLink onClick={handleLinkClick} to="/services" className="block hover:text-blue-600 duration-200">Services</NavLink>
        <NavLink onClick={handleLinkClick} to="/projects" className="block hover:text-blue-600 duration-200">Projects</NavLink>
        <NavLink onClick={handleLinkClick} to="/apps" className="block hover:text-blue-600 duration-200">Apps</NavLink>
        <NavLink onClick={handleLinkClick} to="/products" className="block hover:text-blue-600 duration-200">Products</NavLink>
        <NavLink onClick={handleLinkClick} to="/blogs" className="block hover:text-blue-600 duration-200">Blogs</NavLink>
        <NavLink
          onClick={handleLinkClick}
          to="/contact"
          className="inline-flex items-center px-4 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition duration-300"
        >
          <p>Contact Us</p>
          <ArrowRight size={18} />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
