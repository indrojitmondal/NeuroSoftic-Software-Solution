import React from 'react';
import All from './All/All';

const OurTeam = () => {
  return (
    <div className='w-[90%] mx-auto py-6'>
      <h2 className='text-3xl text-[#0D47A1] font-bold text-center px-4 sm:px-10'>
       Meet Our <span className='text-[#EB6243]'>Team</span>
      </h2>

      {/* Buttons */}
      <div className='flex justify-center mt-5'>
        <div className='flex flex-wrap gap-2 justify-center max-w-full'>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base'>
            ALL
          </button>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            Management
          </button>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            Software Engineer 
          </button>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            Designer
          </button>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            SQA
          </button>
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            HR & Admin
          </button>
          {/* <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            HR & ADMIN
          </button> */}
          <button className='bg-[#458FCD] text-white px-4 py-2 rounded-md text-sm md:text-base uppercase'>
            Consultant
          </button>
        </div>
      </div>

      {/* Team Members Section */}
      <div className='mt-6'>
        <All />
      </div>
    </div>
  );
};

export default OurTeam;
