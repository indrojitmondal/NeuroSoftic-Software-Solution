import React from 'react';
import Categories from './Categories/Categories';

const OurTeam = () => {
  const categories=[
     'ALL',
     'Management',
     'Software Engineer',
     'Designer',
     'SQA',
     'HR & Admin',
     'Consultant'
  ]
  return (
    <div className='w-[90%] mx-auto py-6'>
      <h2 className='text-3xl text-[#0D47A1] font-bold text-center px-4 sm:px-10'>
       Meet Our <span className='text-[#EB6243]'>Team</span>
      </h2>

      <Categories></Categories>
      
     
    </div>
  );
};

export default OurTeam;
