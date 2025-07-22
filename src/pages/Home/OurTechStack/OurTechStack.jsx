import React from 'react';
import { FaAngular, FaNode, FaNodeJs, FaPython, FaReact, FaVuejs } from 'react-icons/fa6';
import { RiNextjsFill } from "react-icons/ri";
import { SiPython } from "react-icons/si";
const OurTechStack = () => {
    return (
        <div className='w-[90%] py-5 mx-auto'>
            <h2 className='text-2xl font-bold text-center'>Our Tech Stack</h2>
            <div className='flex justify-center py-3'>
                <p className='text-lg'>We use secure, high-performance, and scalable technologies</p>

            </div>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Frontend Development</h1>
                    <div className=' grid grid-cols-2 border items-center border-gray-300 p-4 text-center text-6xl'>
                        <div className='flex justify-center'>
                            <FaReact className='text-[#3998B6]'></FaReact>
                        </div>
                        <div className='flex justify-center'>
                            <FaVuejs className='text-[#33A06F]'></FaVuejs>
                        </div>
                        <div className='flex justify-center'>
                            <FaAngular className='text-[#DD1B16]'></FaAngular>
                        </div>
                        <div className='flex justify-center'>
                            <RiNextjsFill />
                        </div>
                    </div>
                </div>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Backend Development</h1>
                    <div className=' grid grid-cols-2 items-center border border-gray-300 p-4 text-center text-6xl'>
                        <div className="relative w-12 h-12 mx-auto">
                            {/* Bottom Half - Yellow */}
                            <SiPython className="absolute top-0 left-0 w-full h-full text-yellow-400" style={{ clipPath: 'inset(50% 0 0 0)' }} />
                            {/* Top Half - Blue */}
                            <SiPython className="absolute top-0 left-0 w-full h-full text-blue-500" style={{ clipPath: 'inset(0 0 50% 0)' }} />
                        </div>
                        <div className='flex justify-center'>
                           
                             <FaNode className='text-[#2D692C] text-8xl' ></FaNode>
                        </div>
                        <div className='flex justify-center'>
                            <FaAngular className='text-[#DD1B16]'></FaAngular>
                        </div>
                        <div className='flex justify-center'>
                            <RiNextjsFill />
                        </div>
                    </div>
                </div>
               

            </div>
        </div>
    );
};

export default OurTechStack;