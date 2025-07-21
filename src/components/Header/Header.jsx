import React from 'react';
import { FaFacebook, FaLinkedin, FaSkype, FaXTwitter } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { IoCallSharp, IoMailSharp } from "react-icons/io5";
import { Link } from 'react-router';
const Header = () => {
    return (
        <header className='fixed top-0 w-full z-[999] transition-all duration-300 bg-white shadow-md'>
            <div className='bg-[#0a2540] text-white py-2  '>

                <div className='w-[90%] mx-auto flex flex-wrap justify-between items-center'>


                    <div className='flex space-x-4'>

                        <Link to={'https://www.facebook.com/neurosoftic'} target='_blank'><FaFacebook className='hover:text-red-400' /></Link>
                        <FaLinkedin className='hover:text-red-400' />
                        <FaXTwitter className='hover:text-red-400' />
                        <FaSkype className='hover:text-red-400'></FaSkype>



                    </div>
                    <div className='text-md tracking-wide space-x-4 md:flex text-right'>


                        <div className='flex gap-2 items-center '><IoMailSharp /> <p className='text-lg'>neurosoftic@gmail.com</p></div>
                        <div className='flex gap-2 items-center ' ><IoCallSharp /> <p className='text-lg'>+8801996105020 </p></div>


                    </div>

                </div>
            </div>
        </header>
    );
};

export default Header;