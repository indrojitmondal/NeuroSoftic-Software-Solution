import React from 'react';
import { Link } from 'react-router';
import webImage from './images/web.jpg'
import mobileAppImage from './images/mobileApps.jpg'
import apiImage from './images/api.jpg'
import dataScapingImage from './images/dataScraping.jpg'
import portfolioImage from './images/portfolio.jpg'
import testingImage from './images/testing.jpg'
import uiUxImage from './images/uiUx.jpg'
import seoImage from './images/seo.jpg'
import editingImage from './images/editing.jpg'
import { FaArrowUp } from 'react-icons/fa6';
import { FaArrowCircleLeft, FaArrowCircleUp } from 'react-icons/fa';
const services = [
  {
    id:1,
    title: 'Website & Software Development',
    link: '/services/web-development',
    image: webImage,
  },
  {
    id:2,
    title: 'Mobile App Development',
    link: '/services/mobile-app',
    image: mobileAppImage,
  },
  {
    id:3,
    title: 'API Integration & Development',
    link: '/services/api-development',
    image: apiImage,
  },
  {
    id:4,
    title: 'Data Scraping, AI & Machine Learning',
    link: '/services/ai-ml',
    image: dataScapingImage,
  },
  {
    id:5,
    title: 'Portfolio & Personal Websites',
    link: '/services/portfolio-websites',
    image: portfolioImage,
  },
  {
    id:6,
    title: 'Software & QA Testing',
    link: '/services/software-testing',
    image: testingImage,
  },
  {
    id:7,
    title: 'UI/UX Design & Development',
    link: '/services/ui-ux-design',
    image: uiUxImage,
  },
  {
    id:8,
    title: 'SEO & Digital Marketing',
    link: '/services/seo-digital-marketing',
    image: seoImage,
  },
  {
    id:9,
    title: 'Graphics & Video Editing',
    link: '/services/graphics-video',
    image: editingImage,
  },
];

const ExploreCategory = () => {
  return (
    <div  className="w-[90%] mx-auto py-5">
     
      <div id='all' className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
           
            key={index}
            className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
          >
            <div  className="relative hover:text-[#FFC107] block w-full h-52 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full   object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
            </div>

            <div  className="p-5 flex flex-col items-center text-center">
              
             <div >
               <Link to={service.link} className="text-xl flex items-center gap-2 hover:underline font-semibold hover:text-[#FFC107] text-gray-800 mb-4">{service.title}
                </Link>

                {/* <Link to={service.link} className='text-center flex items-center gap-2'>
                  Explore 
                  <FaArrowCircleUp className='rotate-45 text-xl text-[#FFC107]'>
                  </FaArrowCircleUp>
                </Link>  */}

                <Link
                to={service.link}
                className="inline-block bg-[#2F88A7]   text-white px-4 py-1 rounded-full hover:bg-[#357e99] transition"
              >
                Explore
              
              </Link>  
             </div>
           
            </div>
          </div>
        ))}
      </div>

     
      

     
    </div>
  );
};

export default ExploreCategory;