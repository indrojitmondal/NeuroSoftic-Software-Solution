
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { CiMenuBurger } from 'react-icons/ci';
import './nav.css'
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(prev => !prev);
  const handleLinkClick = () => {
    setMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  };
  const Lists = [
    <NavLink to="/" className="hover:text-[#F25C2B] duration-200">Home</NavLink>,
    <NavLink to="/products" className="hover:text-[#F25C2B] duration-200">Products</NavLink>,
    <NavLink to="/services" className="hover:text-[#F25C2B] duration-200">Services</NavLink>,
    <NavLink to="/projects" className="hover:text-[#F25C2B] duration-200">Projects</NavLink>,
    <NavLink to="/about-us" className="hover:text-[#F25C2B] duration-200">About Us</NavLink>,
    <NavLink to="/career" className="hover:text-[#F25C2B] duration-200">Career</NavLink>,
  ];
   const handlePage=()=>{
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
   }
  return (

    <div className='sticky top-0 z-50     bg-white '>
      <nav className="w-full  mt-8 md:mt-10  p-0">
        <div className="flex items-center  justify-between w-10/12 mx-auto ">
          {/* Logo */}

          <Link to={'/'}>
            <img src="/logo.png" alt="logo" className="w-28  h-20" />
          </Link>


          {/* Desktop Menu */}
          <div className="hidden md:flex gap-5 text-xl items-center">

            {Lists.map((link, index) => (
              <div onClick={()=>handlePage()} key={index}>{link}</div>
            ))}

          </div>

          <Link onClick={()=>handlePage()}
            id='contactBtn'
            to="/contact"
            className="ml-4 text-xl hidden md:flex items-center bg-[#E86441] px-4 py-2 rounded-full  text-white  hover:bg-[#4766C5] hover:text-white  transition duration-300"
          >
            <p>Contact Us</p>
            <ArrowRight size={18} />
          </Link>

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
          className={`md:hidden  space-y-4 text-xl bg-white rounded-lg shadow-lg px-6 transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
            }`}
        >
          <NavLink onClick={handleLinkClick} to="/" className="block hover:text-[#F25C2B] duration-200">Home</NavLink>
          <NavLink onClick={handleLinkClick} to="/products" className="block hover:text-[#F25C2B] duration-200">Products</NavLink>
          <NavLink onClick={handleLinkClick} to="/services" className="block hover:text-[#F25C2B] duration-200">Services</NavLink>


          <NavLink onClick={handleLinkClick} to="/projects" className="block hover:text-[#F25C2B] duration-200">Projects</NavLink>
          <NavLink onClick={handleLinkClick} to="/about-us" className="block hover:text-[#F25C2B] duration-200">About Us</NavLink>

          <NavLink onClick={handleLinkClick} to="/career" className="block hover:text-[#F25C2B] duration-200">Career</NavLink>
          <NavLink
            onClick={handleLinkClick}
            to="/contact"
            className="inline-flex mb-1 items-center px-4 py-3 rounded-full border border-[#2F88A7] text-[#2F88A7] hover:bg-[#2F88A7] hover:text-white transition duration-300"
          >
            <p>Contact Us</p>
            <ArrowRight size={18} />
          </NavLink>
        </div>
      </nav>
    </div>




  );
};

export default Navbar;
