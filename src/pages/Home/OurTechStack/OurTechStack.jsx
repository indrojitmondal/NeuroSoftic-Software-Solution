import React from 'react';
import { FaAngular, FaBootstrap, FaNode, FaNodeJs, FaPython, FaReact, FaVuejs } from 'react-icons/fa6';
import { RiNextjsFill } from "react-icons/ri";
import { SiPython } from "react-icons/si";
import { SiBlazor } from "react-icons/si";
import { DiJqueryLogo } from "react-icons/di";
import { SiExpress, SiMongodb, SiTailwindcss, SiFirebase, SiVercel, SiCplusplus } from 'react-icons/si';
import { SiDaisyui } from "react-icons/si";

const OurTechStack = () => {
    return (
        <div className=' py-5  bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100'>
            <h2 className='text-2xl font-bold text-center'>Our Tech Stack</h2>
            <div className='flex justify-center py-3'>
                <p className='text-lg'>We use secure, high-performance, and scalable technologies</p>

            </div>

            <div className='grid grid-cols-1 px-6 mt-4 gap-6 md:grid-cols-3'>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Frontend Development</h1>
                    <div className=' grid grid-cols-3 border items-center border-gray-300 p-4 text-center'>
                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>React</p>
                                <FaReact size={60} className='text-[#3998B6]'></FaReact>

                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div>
                                <p className='font-bold'>Vue</p>
                                <FaVuejs size={60} className='text-[#33A06F]'></FaVuejs>

                            </div>
                        </div>
                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Angular</p>
                                <FaAngular size={60} className='text-[#DD1B16]'></FaAngular>

                            </div>
                        </div>
                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>NextJs</p>
                                <RiNextjsFill size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Blazor</p>
                                <SiBlazor className='text-[#592C8C]' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Bootstrap</p>
                                <FaBootstrap className='text-[#8812FC]' size={60} />
                            </div>
                        </div>
                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Jquery</p>
                                <DiJqueryLogo className='text-[#0769AD]' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Tailwind</p>
                                <SiTailwindcss className='text-cyan-400' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>DaisyUI</p>
                                <SiDaisyui className='text-[#FFCD2D]' size={60} />
                            </div>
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