import React from 'react';
import ReadyHeadLine from '../ReadyHeadLine';
import one from './Images/1.png'
import two from './Images/2.png'
import three from './Images/3.png'
import four from './Images/4.png'
import five from './Images/5.png'
import six from './Images/6.png'
import { FaLocationArrow } from 'react-icons/fa';
import { Link } from 'react-router';
const products = [
    {
        title: 'Modern B2C E-Commerce Storefron',
        description: 'A responsive and user-friendly online store for seamless shopping and auto customer experience.',
        image: one,
        link: 'https://ecom1.creativedesign.com.bd/'
    },
    {
        title: 'Elegant Fashion E-Commerce Template',
        description: 'A stylish and clean online shopping platform tailored for clothing, accessories, and fashion brands.',
        image: two,
        link: 'https://ecom2.creativedesign.com.bd/'
    },
    {
        title: 'Grocery & Essentials E-Commerce Website',
        description: 'A functional and clean e-commerce template ideal for selling groceries, daily needs, and household essentials.',
        image: three,
        link: 'https://ecom3.creativedesign.com.bd/'
    }, 
    {
        title: 'Electronics E-Commerce Template',
        description: 'A modern and dynamic online store design crafted for electronics, gadgets, and tech product sales.',
        image: four,
        link: 'https://ecom4.creativedesign.com.bd/'
    },
    {
        title: 'Furniture & Interior E-Commerce Store',
        description: 'A sleek and elegant template perfect for showcasing and selling furniture, home decor, and interior design.',
        image: five,
        link: 'https://ecom5.creativedesign.com.bd/'
    },
    {
        title: 'Organic & Grocery E-Commerce Template',
        description: 'Fresh, clean design ideal for organic food, grocery, and daily essentials online stores.',
        image: six,
        link: 'https://ecom9.creativedesign.com.bd/'
    }
    

]
const ReadyECommerce = () => {
    return (
        <div>
            <ReadyHeadLine heading={'E-Commerce'}></ReadyHeadLine>
           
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

export default ReadyECommerce;