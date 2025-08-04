import React from 'react';
import ReadyHeadLine from '../ReadyHeadLine';
import one from './Images/one.png'
import two from './Images/two.png'
import three from './Images/three.png'
import four from './Images/four.png'
import five from './Images/five.png'
import six from './Images/six.png'
import Demos from '../components/Demos';
import { FaLocationArrow } from 'react-icons/fa';
import { Link } from 'react-router';
const ReadyPortfolioWebsites = () => {
    const products =[
        {
            title: 'Creative Personal Portfolio Website',
            description: 'A sleek and modern template to showcase personal skills, projects, and professional achievements online.',
            image: one,
            link: 'https://portfolio.creativedesign.com.bd/'
        },
        {
            title: 'IT Solutions & Software Company Website',
            description: 'Professional and responsive template for showcasing IT services, software products, and digital solutions.',
            image: two,
            link: 'https://www.it.creativedesign.com.bd/'
        },
        {
            title: 'Union Council Website Template',
            description: 'Informative and accessible design for local government services, notices, and citizen engagement.',
            image: three,
            link: 'https://union.creativedesign.com.bd/'
        },
        {
            title: 'Classic Online BUS Booking System',
            description: 'Classic Online BUS Booking System offers easy, fast, and secure bus ticket reservations online.',
            image: four,
            link: 'http://flutter.classicitltd.com/'
        },
        {
            title: 'Atlas – Laravel Travel Agency Management System',
            description: 'A powerful Laravel-based solution for managing tour packages, bookings, destinations, and travel agency operations.',
            image: five,
            link: 'https://demo.creativeitem.com/atlas-laravel/'

        },
        {
            title: 'Bullion – Gold & Silver Trading Platform',
            description: 'A sleek and secure platform for real-time bullion pricing, trading, and investment portfolio management.',
            image: six,
            link: 'https://bullion.bugfinder.app/'
        }
    ]
    return (
        <div>
            <ReadyHeadLine heading={'Portfolio, Corporate & Booking Websites'}></ReadyHeadLine>
             {/* <Demos products={products}></Demos> */}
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

export default ReadyPortfolioWebsites;