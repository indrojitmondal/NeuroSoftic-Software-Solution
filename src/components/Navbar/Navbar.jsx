import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='w-[90%] mt-8 mx-auto '>

           <div className='flex items-center justify-around'>
             {/* logo */}
             <div>
                <img src="/logo.jpg" className='w-28 h-28 ' alt="logo" />
            </div>
            {/* Menu */}
            <div className='flex gap-5 text-xl'>
                <NavLink>
                    Home
                </NavLink>
                <NavLink>
                    About Us
                </NavLink>
                <NavLink>
                    Services
                </NavLink>
                <NavLink>
                    Projects
                </NavLink>
                <NavLink>
                    Apps
                </NavLink>
                <NavLink>
                    Apps
                </NavLink>
                <NavLink>
                    Products
                </NavLink>
                <NavLink>
                    Blogs
                </NavLink>
               
            </div>
            <div>
            <NavLink className={'text-xl'}>
                   Contact Us
                </NavLink>
            </div>
           </div>
            
        </div>
    );
};

export default Navbar;