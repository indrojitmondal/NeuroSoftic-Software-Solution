import React from 'react';
import leftImage from './left.jpg';

const WhatWeDo = () => {
    return (
        <div className='bg-gray-200 py-5 '>
            {/* <h2 className='text-2xl font-bold text-center'>Our Services</h2> */}
            <h1 className='text-4xl font-bold text-center'> <span className='text-[#1A66A1]'>Our</span> <span className='text-[#EB6243]'>Services</span> </h1>
             
            <div className='grid grid-cols-1 mt-4 md:grid-cols-2 gap-6'>
                {/* Left */}
                <div>
                    <img className='w-full rounded-md' src={leftImage} alt="aboutUs" />
                </div>

                {/* Right */}
                <div className='flex flex-col justify-center'>
                    <p className='py-3 px-5'>
                        Neurosoftic Software Solution is a modern software development company delivering smart, scalable, and user-friendly digital solutions. Founded in 2025, we serve clients across industries like education, healthcare, finance, and e-commerce. Our services include web and mobile app development, cloud integration, and enterprise software tailored to each client's needs. With a focus on collaboration, quality, and innovation, our skilled team turns ideas into impactful digital products using agile practices and the latest technologies. Neurosoftik is committed to delivering quality software solutions on time. Our skilled technical team is capable of developing any type of mobile app, service or product based software or web application within a deadline of 1-2 months.
                    </p>

                    <div className='flex flex-col gap-3 mt-4 px-5'>
                        <button className='bg-[#f0f0f0] hover:bg-black hover:text-white border border-black text-black py-2 px-4 rounded transition-all duration-300'>
                         Web Applications
                        </button>
                        <button className='bg-[#f0f0f0] hover:bg-black hover:text-white border border-black text-black py-2 px-4 rounded transition-all duration-300'>
                            Management Software
                        </button>
                        <button className='bg-[#f0f0f0] hover:bg-black hover:text-white border border-black text-black py-2 px-4 rounded transition-all duration-300'>
                            Mobile Apps
                        </button>
                        <button className='bg-[#f0f0f0] hover:bg-black hover:text-white border border-black text-black py-2 px-4 rounded transition-all duration-300'>
                             Automation & AI-Based Models
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhatWeDo;
