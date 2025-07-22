import React from 'react';
import bgImage from './hero.png';

const Hero = () => {
  return (
    <div
      id="hero"
      className="min-h-[500px] flex items-center  px-4 py-8"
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
            BEST SOFTWARE SOLUTION <br className="hidden sm:block" /> IN BANGLADESH
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-700">
            The largest retail software & solutions provider in Bangladesh.
          </p>
          <p className="text-sm sm:text-base text-gray-600">
            Get the best retail POS software with POS billing for your business.
            Our solutions cut costs, increase profits, and help your retail store grow faster.
            Enjoy easy, quick, and accurate billing that keeps your customers happy!
          </p>
          <button className="uppercase bg-primary text-white rounded-xl px-6 py-3 hover:bg-black transition-colors duration-500 ease-in-out">
            Contact Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
