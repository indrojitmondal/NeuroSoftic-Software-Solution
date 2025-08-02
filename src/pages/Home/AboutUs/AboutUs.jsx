import React from 'react';
import rightImage from './right.jpg';

const AboutUs = () => {
  return (
    <div className=" bg-gray-400">
      {/* <h2 className="text-4xl font-bold px-10 py-4">About Us</h2>
      */}
      <h1 className='text-4xl font-bold px-10 py-4'> <span className='text-[#1A66A1]'>About</span> <span className='text-[#EB6243]'>US</span> </h1>
             
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left - Text Section */}
        <div className=" bg-[#1A578A] text-white  p-6 ">
          
           <h1 className='text-xl font-bold'>Neurosoftic Software Solution</h1>
          <p className="mb-4 text-sm md:text-base">
          At our core, we are a team of passionate developers, designers, and strategists dedicated to building intelligent digital solutions. From Website & Software Development to cutting-edge Mobile Applications, we specialize in crafting custom solutions that solve real-world problems. Our expertise spans API Integration & Development, AI, Machine Learning & Web Scraping, and seamless Portfolio Website creation to help individuals and businesses showcase their identity online.
          </p>
          <p className="mb-4 text-sm md:text-base">
          Our key projects include powerful solutions such as Real Estate Management, Health Management, Transportation Management, and Event Management Systems. We also offer advanced tools for VAT & Tax Filing Automation and comprehensive Accounting & Billing Software. Each product is designed to streamline operations, enhance efficiency, and meet the unique needs of businesses across various industries.
          </p>
          <p className="text-sm md:text-base">
          Our product line includes versatile and scalable solutions such as ERP, HRM, E-commerce platforms, and POS systems—built to streamline business operations. We also offer specialized systems like EIMS (Educational Institute Management System), LMS (Learning Management System), CRM (Customer Relationship Management), and Hotel & Restaurant Management Software. Each product is crafted to enhance productivity, improve customer engagement, and support seamless digital transformation across various industries.
          </p>
        </div>

        {/* Right - Image Section */}
        <div className="">
          <img
            src={rightImage}
            alt="about us"
            className="w-full h-full object-cover "
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
