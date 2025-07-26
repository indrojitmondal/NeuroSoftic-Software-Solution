import React from 'react';
import indrojitImage from './indrojit.jpg'
import { FaLinkedin } from 'react-icons/fa6';
import { Link } from 'react-router';
const All = () => {
    return (
        <div className='grid grid-cols-1 mt-5 md:grid-cols-4'>

            <div className='bg-[#458FCD] border transition duration-300 hover:-translate-1 border-white rounded-xl'>
                 <img className='h-fit w-full rounded-t-xl' src={indrojitImage} alt="Indrojit" />
                 <div className='p-4 text-white flex items-center justify-between '>
                   <div>
                   <h1 className='text-lg font-bold'>Indrojit Mondal</h1>
                  <p>Software Engineer</p>
                   </div>
                   <Link to={'#'}>
                    <FaLinkedin size={30}></FaLinkedin>
                   </Link>
                 </div>
                 
            </div>
            
        </div>
    );
};

export default All;