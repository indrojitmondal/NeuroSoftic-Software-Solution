import React from 'react';
import All from './All/All';

const OurTeam = () => {
  return (
    <div className='w-[90%] mx-auto py-5'>
           <h2 className='text-3xl text-[#0D47A1] font-bold text-center px-10'>Our Team</h2>
           <div className='flex justify-center mt-5'>

                <div className='flex gap-2'>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md'>ALL</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>Project Manager</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>Executive</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>Marketing</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>Software Engineer</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>QA</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>HR & ADMIN</button>
                  <button className='btn bg-[#458FCD] text-white px-4 py-2 rounded-md uppercase'>Consultant</button>
                  
                </div>
               
               

           </div>
            {/* Container */}
           <div className=''>
                       <All></All>
            </div>
             
    </div>
  );
};

export default OurTeam;