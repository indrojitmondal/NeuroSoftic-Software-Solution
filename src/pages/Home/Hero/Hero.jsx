
import React from 'react';
import bgImage from './hero.png';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import './styles.css'
const Hero = () => {
  return (
    <div
      id="hero"
      className=" md:min-h-[500px] py-5  flex items-center hero-bg-mobile-hide px-4 "
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        id="contact"
        className=" p-5 sm:p-6 md:p-10 w-full max-w-md sm:max-w-xl md:max-w-3xl text-center "
      >
        <div className="space-y-4">
          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-gray-900">
            BEST SOFTWARE <span className='text-[#E86441]'> SOLUTION</span>  <br className="hidden sm:block" /> IN BANGLADESH
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-700">
            The largest retail software & solutions provider in Bangladesh.
          </p>
          <p className="text-sm sm:text-base text-gray-600">
          Get the best website and software development solutions tailored to your business needs. Our services streamline operations, boost efficiency, and help your brand grow faster. Enjoy modern, user-friendly, and reliable applications that keep your customers engaged and satisfied.
          </p>
         <div className='mt-8'>
         <Link to={'/services'} className="uppercase  bg-[#2F88A7]  text-white rounded-xl px-6 py-3 hover:bg-[#4791ac] transition-colors duration-500 ease-in-out">
            Explore Now 

        
          </Link>
         </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
