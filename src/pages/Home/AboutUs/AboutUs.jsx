import React from 'react';
import rightImage from './right.jpg';

const AboutUs = () => {
  return (
    <div className=" bg-gray-400">
      <h2 className="text-2xl font-bold px-10 py-4">About Us</h2>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left - Text Section */}
        <div className=" bg-[#009CCE] text-white  p-6 ">
          
           <h1 className='text-xl font-bold'>Neurosoftic Software Solution</h1>
          <p className="mb-4 text-sm md:text-base">
            We are a dedicated team of developers and digital innovators committed to building modern, scalable, and impactful solutions. Whether it's artificial intelligence tools, real estate management systems, or healthcare scheduling platforms, our goal is to make technology work seamlessly for people and businesses.
          </p>
          <p className="mb-4 text-sm md:text-base">
            Our product line includes VAT and tax filing automation, accounting and billing software, and data scraping systems — all designed to reduce manual effort, minimize errors, and boost efficiency across industries.
          </p>
          <p className="text-sm md:text-base">
            With a focus on innovation, performance, and user experience, we continue to push the boundaries of what’s possible — helping our clients stay ahead in a fast-evolving digital world.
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
