
import React, { useEffect, useState } from 'react';
import quoteImage from './Images/quo.png'
import bgImage from './Images/bg.png'
import customerImage from './Images/customer.jpg'
import { fadeIn } from '../../../variants';
import { motion } from 'framer-motion';
const CustomerFeedback = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
    };
    handleResize(); // initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
    const feedbacks = [
        {
            status: 'I needed a complete automation system for visa application processing along with a full management and accounting solution. The team delivered exactly what I needed using Python Selenium for automation and built the full system with Next.js and Node.js. Everything works autoly — I’m truly satisfied with their work.',
            author: 'Farhan Ahmed Rakib'
        },
        {
            status: 'I needed a fast, user-friendly, and scalable e-commerce platform. The team built the entire system using the MERN stack, and the result was beyond impressive. From dynamic product listings and secure user authentication to auto checkout and order management — everything was perfectly implemented. The site performs flawlessly across devices. I’m really happy with their professionalism and technical skills.',
            author: 'Arefin Mahmud Tanim'
        }
    ]
    return (
        <div className='bg-gradient-to-tr from-0% to-[#9CAEE1] '>
            <div className=' w-[90%] mx-auto'>
            {/* <h1 className='text-[42px] text-center font-medium'>What Our Clients Say</h1> */}
            <h1 className='text-4xl pt-8 font-bold text-center'>
                <span className='text-[#1A66A1]'>What Our Clients</span>{' '}
                <span className='text-[#EB6243]'>Say</span>
            </h1>
            <div className='  '>


               
                    <div
                
               
                className=' grid grid-cols-1 md:gap-8 md:grid-cols-2 pb-3 px-4'>

                    {
                        feedbacks.map((fd, index) => (
                            <div key={index} className=''>
                                <img src={quoteImage} className='w-10 h-10' alt="quote" />
                                <p className='pl-8 text-lg md:h-[180px]'> {fd.status} </p>
                               <div className='flex justify-end'>
                               < div 
                                className='w-fit text-right'
                                 style={{
                                    backgroundImage: `url(${bgImage})`,
                                    backgroundPosition: 'center',
                                    backgroundSize: 'cover'

                                }} >
                                    <h1 className='text-xl py-4 font-bold text-right px-8'>- {fd.author}</h1>

                                </div>
                               </div>

                            </div>
                        ))
                    }








                </div>
              
                
               
               
               
            

                






            </div>
        </div>
        </div>
    );
};

export default CustomerFeedback;
