import React from 'react';
import {
    FaFacebook,
    FaLinkedin,
    FaXTwitter,
    FaSkype,
    FaWhatsapp
} from 'react-icons/fa6';
import { FaLocationDot } from "react-icons/fa6";
import { IoCallSharp, IoMailSharp } from 'react-icons/io5';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="bg-[#1A2942] text-white pt-10 pb-5">
            <div className="px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {/* Logo + Description */}
                <div>
                    <div className='bg-white w-28'>

                    
                    <Link to={'/'}><img src="/logo.png" alt="logo" className="w-full  h-28 mb-4" /></Link>
                    </div>
                    
                    <p className="text-sm text-[#B4C5E0] leading-relaxed">
                        Empowering your business with cutting-edge digital solutions.
                    </p>
                    {/* Social Icons */}
                    <div className="flex flex-wrap gap-3 mt-4">
                        <a target='_blank' href="https://www.facebook.com/neurosoftic" aria-label="Facebook"><FaFacebook className="text-lg hover:text-blue-500" /></a>
                        <a target='_blank'href="https://www.linkedin.com/company/neurosoftic-software-solution/posts/?feedView=all" aria-label="LinkedIn"><FaLinkedin className="text-lg hover:text-blue-300" /></a>
                        <a target='_blank' href="https://api.whatsapp.com/send?phone=8801996105020&text&context=Afd2AKyovyZ7tVRn-B_BkQKcccZ5XcYqlufnp7NogYZYwQhDnCtls-H6tHgh2X2TKHbvFOsqrXx7Gh5SfQzEpsgV0c2gthfnGkkAUswL_2-wFagfztRfVFXMxTcV-mzpDniadbjHSASXw_yP8U6XeHqlSg&source&app=facebook" aria-label="whatsapp"><FaWhatsapp className="text-lg hover:text-blue-400" /></a>
                       
                   
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Services</h3>
                    <ul className="space-y-2 text-sm text-[#B4C5E0]">
                        <li><a href="#" className="hover:text-white">Website & Software Development</a></li>
                        <li><a href="#" className="hover:text-white">Mobile App Development</a></li>
                        <li><a href="#" className="hover:text-white">Data Scraping, AI & Machine Learning</a></li>
                        <li><a href="#" className="hover:text-white">Portfolio Websites</a></li>
                        <li><a href="#" className="hover:text-white">Software QA & Testing</a></li>
                        <li><a href="#" className="hover:text-white">UI/UX Design and Development</a></li>
                        <li><a href="#" className="hover:text-white">SEO & Digital Marketing</a></li>
                       
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Company</h3>
                    <ul className="space-y-2 text-sm text-[#B4C5E0]">
                        <li><a href="/about-us" className="hover:text-white">About Us</a></li>
                        <li><a href="/projects" className="hover:text-white">Projects</a></li>
                        <li><a href="" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="" className="hover:text-white">FAQ</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Contact</h3>
                   

                    <div className='text-md tracking-wide space-x-4 text-right'>


                        <div className=' flex gap-2 items-center '><IoMailSharp /> <p className='text-[#B4C5E0]'>neurosoftic@gmail.com</p></div>
                        <div className='flex gap-2 items-center ' ><IoCallSharp /> <p className='text-[#B4C5E0]'>+8801996105020</p></div>
                        <div className='flex gap-2 items-center ' ><IoCallSharp /> <p className='text-[#B4C5E0]'>+8801865613084</p></div>


                    </div>
                    <h3 className="text-lg font-semibold my-3">Our Office</h3>
                   
                    <div className='space-y-3'>
                    <div className='flex gap-3 items-center'>
                         <FaLocationDot size={20} /> 
                         <p className='text-sm text-[#B4C5E0]'>Capital Super Market, Shop# 35, (1st Floor), 104, Green Road, Dhaka-1215</p>
                    </div>
                    
                    <div className='flex gap-3 items-center'>
                         <FaLocationDot size={20} /> 
                         <p className='text-sm text-[#B4C5E0]'>19/2 (Lift -18), East Tower , China Town, Noya Palton, Dhaka-1000</p>
                    </div>
                    <div className='flex gap-3 items-center'>
                         <FaLocationDot size={20} /> 
                         <p className='text-sm text-[#B4C5E0]'>House N-6, Section-6, Block-C, Avenue-4 , Mirpur-06, Dhaka-126</p>
                    </div>
                    </div>
                </div>
            </div>

            {/* Bottom Text */}
            <div className="bg-[#0A2540] text-white border-t border-gray-700 mt-10 pt-5 text-center text-xs sm:text-sm  px-4">
                © {new Date().getFullYear()} Neurosoftic Software Solution. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
