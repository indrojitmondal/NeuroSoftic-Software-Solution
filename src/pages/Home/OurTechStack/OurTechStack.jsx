import React from 'react';
import { FaAngular, FaBootstrap, FaLaravel, FaNode, FaNodeJs, FaPython, FaReact, FaVuejs } from 'react-icons/fa6';
import { RiNextjsFill } from "react-icons/ri";
import { SiDotnet, SiFlask, SiJavascript, SiKnexdotjs, SiMysql, SiPhp, SiPostgresql, SiPrisma, SiPython, SiTypescript } from "react-icons/si";
import { SiBlazor } from "react-icons/si";
import { DiJqueryLogo, DiMsqlServer } from "react-icons/di";
import { SiExpress, SiMongodb, SiTailwindcss, SiFirebase, SiVercel, SiCplusplus } from 'react-icons/si';
import { SiDaisyui } from "react-icons/si";
import { SiDjango } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { IoLogoFirebase } from "react-icons/io5";
const OurTechStack = () => {
    return (
        <div className=' py-5 pb-10  bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100'>
            <h2 className='text-2xl font-bold text-center'>Our Tech Stack</h2>
            <div className='flex justify-center py-3'>
                <p className='text-lg'>We use secure, high-performance, and scalable technologies</p>

            </div>

            <div className='grid grid-cols-1 px-6 mt-4 gap-6 md:grid-cols-3'>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Frontend Development</h1>
                    <div className=' grid grid-cols-3  items-center  p-4 text-center'>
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
                    <div className=' grid grid-cols-3  items-center  p-4 text-center '>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Laravel</p>
                                <FaLaravel className='text-red-400' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>NodeJs</p>
                                <FaNode size={60} className='text-[#2D692C] ' ></FaNode>

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Django</p>
                                <SiDjango size={60} className='text-[#0C4B33] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Flask</p>
                                <SiFlask size={60} className='text-[#7FBFDC] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>ASP.NET</p>
                                <SiDotnet size={60} className='text-[#7FBFDC] ' />

                            </div>

                        </div>

                    </div>
                </div>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Databse</h1>
                    <div className=' grid grid-cols-3  items-center  p-4 text-center '>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>PostgreSQL</p>
                                <SiPostgresql className='text-[#31648C]' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>MySQL</p>
                                <SiMysql size={60} className='text-[#42759C] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>MongoDB</p>

                                <SiMongodb size={60} className='text-[#69A746]' />



                            </div>

                        </div>

                        <div className='flex justify-center'>
                            <div className='text-center'>
                                <p className='font-bold'>MS-SQL</p>
                                <DiMsqlServer className='text-red-400' size={60} />


                            </div>
                        </div>


                    </div>
                </div>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>ORMS</h1>
                    <div className=' grid grid-cols-3  items-center  p-4 text-center '>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Prisma</p>
                                <SiPrisma className='text-[#31648C]' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Knex</p>
                                <SiKnexdotjs size={60} className='text-[#FF8144] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>
                            <div className='text-center'>
                                <p className='font-bold'>PyMongo</p>
                                <div className='flex items-center justify-center gap-3'>
                                    <SiMongodb size={40} className='text-[#47A248]' />
                                    <SiPython size={40} className='text-[#3776AB]' />
                                </div>
                            </div>
                        </div>




                    </div>
                </div>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Languages</h1>
                    <div className=' grid grid-cols-3  items-center  p-4 text-center '>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>C#</p>
                                <TbBrandCSharp className='text-[#512BD4]' size={60} />

                            </div>
                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>PHP</p>
                                <SiPhp size={60} className='text-[#FF8144] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>TypeScript</p>
                                <SiTypescript size={60} className='text-[#3178C6] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>JavaScript</p>
                                <SiJavascript size={60} className='text-[#FCDC00] ' />

                            </div>

                        </div>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Python</p>

                                <SiPython size={40} className='text-[#3776AB]' />
                            </div>

                        </div>






                    </div>
                </div>
                <div className='border bg-base-200 shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4'>
                    <h1 className='text-center border border-gray-300 p-4 font-bold '>Real Time Communication</h1>
                    <div className=' grid grid-cols-3  items-center  p-4 text-center '>

                        <div className='flex justify-center'>

                            <div>
                                <p className='font-bold'>Firebase</p>

                                <IoLogoFirebase className='text-[#DD2C00]' size={60} />
                            </div>
                        </div>

                        <div className='flex justify-center'>
                            <div className='text-center'>
                                <p className='font-bold'>WebSocket</p>
                                <div className=''>
                                    <img src="/webSocket.png" className='w-14 h-14' alt="" />
                                </div>
                            </div>
                        </div>

                        <div className='flex justify-center'>
                            <div className='text-center'>
                                <p className='font-bold'>SignalR</p>
                                <div className=''>
                                    <img src="/signalIR.png" className='w-14 h-14' alt="" />
                                </div>
                            </div>
                        </div>

                        






                    </div>
                </div>


            </div>
        </div>
    );
};

export default OurTechStack;