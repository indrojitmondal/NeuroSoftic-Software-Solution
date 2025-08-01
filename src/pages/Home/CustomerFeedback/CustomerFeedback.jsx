import React from 'react';
import quoteImage from './Images/quo.png'
import bgImage from './Images/bg.png'
import customerImage from './Images/customer.jpg'
const CustomerFeedback = () => {
    return (
        <div className='mt-5 w-[90%] mx-auto'>
            {/* <h1 className='text-[42px] text-center font-medium'>What Our Clients Say</h1> */}
            <h1 className='text-4xl font-bold text-center'>
        <span className='text-[#1A66A1]'>What Our Clients</span>{' '}
        <span className='text-[#EB6243]'>Say</span>
      </h1> 
            <div className='mt-[40px] '>

                <div className='bg-[#F2F4F6] grid grid-cols-1 gap-8 md:grid-cols-2 px-4'>

                    <div className='py-10'>
                        <img src={quoteImage} className='w-10 h-10' alt="quote" />
                        <p className='pl-8 text-lg md:h-[180px]'> I needed a complete automation system for visa application processing along with a full management and accounting solution. The team delivered exactly what I needed using Python Selenium for automation and built the full system with Next.js and Node.js. Everything works smoothly — I’m truly satisfied with their work.</p>
                         < div style={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundPosition: 'center',
                            backgroundSize: 'cover'
                         }}>
                         <h1 className='text-xl py-4 font-bold text-right'>- Farhan Ahmed Rakib</h1>
                      
                         </div>
                    
                    </div>

                    <div className='py-10'>
                        <img src={quoteImage} className='w-10 h-10' alt="quote" />
                        <p className='pl-8 md:h-[180px] text-lg'> I needed a fast, user-friendly, and scalable e-commerce platform. The team built the entire system using the MERN stack, and the result was beyond impressive. From dynamic product listings and secure user authentication to smooth checkout and order management — everything was perfectly implemented. The site performs flawlessly across devices. I’m really happy with their professionalism and technical skills.</p>
                         < div style={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundPosition: 'center',
                            backgroundSize: 'cover'
                         }}>
                         <h1 className='text-xl font-bold py-4 text-right'>- Arefin Mahmud Tanim</h1>
                      
                         </div>
                    
                    </div>



                </div>

                


            </div>
        </div>
    );
};

export default CustomerFeedback;