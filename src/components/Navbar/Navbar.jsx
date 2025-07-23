import { ArrowRight } from 'lucide-react';
import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className="w-[90%] mt-8 mx-auto">
            <div className="flex items-center justify-between">
                {/* Logo */}
                <div>
                    <img src="/logo.jpg" className="w-28 h-28" alt="logo" />
                </div>

                {/* Menu */}
                <div className="flex gap-5 text-xl items-center">
                    <NavLink to="/" className="hover:text-primary duration-200">Home</NavLink>
                    <NavLink to="/about-us" className="hover:text-primary duration-200">About Us</NavLink>
                    <NavLink to="/services" className="hover:text-primary duration-200">Services</NavLink>
                    <NavLink to="/projects" className="hover:text-primary duration-200">Projects</NavLink>
                    <NavLink to="/apps" className="hover:text-primary duration-200">Apps</NavLink>
                    <NavLink to="/products" className="hover:text-primary duration-200">Products</NavLink>
                    <NavLink to="/blogs" className="hover:text-primary duration-200">Blogs</NavLink>

                   
                </div>
                 {/* CTA Button Styled Link */}
                 <NavLink
                        to="/contact"
                        className="ml-4 flex items-center  px-4 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300"
                    >
                        <p>Contact Us </p>
                        <ArrowRight size={18} />
                    </NavLink>
            </div>
        </div>
    );
};

export default Navbar;