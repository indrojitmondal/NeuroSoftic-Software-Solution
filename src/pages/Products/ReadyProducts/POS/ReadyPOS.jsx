import React from 'react';
import ReadyHeadLine from '../ReadyHeadLine';
import { Link } from 'react-router';
import { FaLocationArrow } from 'react-icons/fa';
import one from './Images/1.png'
import two from './Images/2.png'
import three from './Images/3.png'
const products =[
    {
        title: 'Point of Sale (POS) Management System',
        description: 'A streamlined web-based POS solution for managing sales, inventory, and customer transactions efficiently.',
        image: one,
        link: 'https://pos1.creativedesign.com.bd/'
    },
    {
        title: 'Retail POS & Inventory Dashboard',
        description: 'User-friendly POS system for retail businesses to manage sales, stock, and billing seamlessly.',
        image: two,
        link: 'https://pos2.creativedesign.com.bd/'
    },
    {
        title: 'Modern POS System for Small Businesses',
        description: 'Efficient and responsive POS template designed for billing, inventory, and daily retail operations.',
        image: three,
        link: 'https://pos3.creativedesign.com.bd/'

    }
    
]
const ReadyPOS = () => {
    return (
        <div>
              <ReadyHeadLine heading={'POS Software'}></ReadyHeadLine>
              <div className='w-[90%] mx-auto mt-4'>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products?.map((service, index) => (
                        <div
                            key={index}
                            className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
                        >
                            {/* Image with aspect ratio */}
                            <div className="relative hover:text-[#FFC107] block w-full aspect-[4/3] overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
                            </div>

                            <div className="p-5 flex flex-col items-center text-center">
                                <div>
                                    <Link to={service.link}



                                        className="text-xl flex items-center  hover:underline text-[#2F88A7] font-semibold hover:text-[#EB6243] "
                                    >
                                        {service.title}
                                    </Link>

                                    <p className='py-2 text-center'>{service?.description}</p>

                                    <Link
                                        to={service.link}

                                        className="inline-flex gap-4 items-center bg-[#2F88A7] text-white px-4 py-1 rounded-full hover:bg-[#EB6243] transition"
                                    >
                                        Visit Now
                                        <FaLocationArrow />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        
        </div>
    );
};

export default ReadyPOS;