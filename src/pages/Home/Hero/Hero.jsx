import React from 'react';
import bgImage from './bg2.jpg';
import { Link } from 'react-router';
import Carousel from './Carousel/Carousel';

const Hero = () => {
  return (
    <div
      id="hero"
      className="min-h-[400px] bg-gradient-to-br from-[#113D6C] to-[#0A2A53]  grid grid-cols-1 md:grid-cols-2   "
      style={{
        // backgroundImage: `url(${bgImage})`,
        // backgroundSize: 'cover',
        // backgroundPosition: 'center',
      }}
    >
      <div
        
        className=" p-5 flex items-center  "
      >
        <div className="space-y-4 px-2">
          
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-white">
            NEUROSOFTIC SOFTWARE SOLUTION 
          </h1>
          <h1 className="text-xl sm:text-2xl md:text-2xl font-bold text-center text-white">
            BEST SOFTWARE SOLUTION  IN BANGLADESH
          </h1>
         
          <p className="text-sm sm:text-base md:text-lg font-semibold text-white">
          Bangladesh’s leading innovator in retail software and intelligent business solutions.
          </p>
          <p className="text-sm sm:text-base text-white">
            Get the best retail POS software with POS billing for your business.
            Our solutions cut costs, increase profits, and help your retail store grow faster.
            Enjoy easy, quick, and accurate billing that keeps your customers happy!
          </p>
          <div className=' text-center '>
          <Link to={'/services'} className="uppercase text-center bg-[#2F88A7] text-white rounded-xl px-6 py-3 hover:bg-[#1A5C91] transition-colors duration-500 ease-in-out">
            Explore Now
          </Link>
          </div>
        
        </div>
      </div>
      <div className=' '>

        <Carousel></Carousel>
       
      </div>
    </div>
  );
};

export default Hero;
