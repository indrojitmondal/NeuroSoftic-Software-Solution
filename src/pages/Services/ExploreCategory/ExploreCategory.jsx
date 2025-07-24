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
const services = [
  {
    title: 'Website & Software Development',
    link: '/services/web-development',
    image: webImage,
  },
  {
    title: 'Mobile App Development',
    link: '/services/mobile-app',
    image: mobileAppImage,
  },
  {
    title: 'API Integration & Development',
    link: '/services/api-development',
    image: apiImage,
  },
  {
    title: 'Data Scraping, AI & Machine Learning',
    link: '/services/ai-ml',
    image: dataScapingImage,
  },
  {
    title: 'Portfolio & Personal Websites',
    link: '/services/portfolio-websites',
    image: portfolioImage,
  },
  {
    title: 'Software & QA Testing',
    link: '/services/software-testing',
    image: testingImage,
  },
  {
    title: 'UI/UX Design & Development',
    link: '/services/ui-ux-design',
    image: uiUxImage,
  },
  {
    title: 'SEO & Digital Marketing',
    link: '/services/seo-digital-marketing',
    image: seoImage,
  },
  {
    title: 'Graphics & Video Editing',
    link: '/services/graphics-video',
    image: editingImage,
  },
];

const ExploreCategory = () => {
  return (
    <div className="w-[90%] mx-auto py-5">
     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
          >
            <div className="relative w-full h-52 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
            </div>

            <div className="p-5 flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{service.title}</h3>
              <Link
                to={service.link}
                className="inline-block bg-[#2F88A7] text-white px-5 py-2 rounded-full hover:bg-[#3d94b4] transition"
              >
                Explore
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreCategory;