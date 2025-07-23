import React from 'react';
import indrojitImage from './indrojit.jpg'
const All = () => {
    return (
        <div className='grid grid-cols-1 mt-5 md:grid-cols-4'>

            <div className='bg-[#458FCD] border border-white rounded-xl'>
                 <img className='h-fit w-full rounded-t-xl' src={indrojitImage} alt="Indrojit" />
                 <div className='p-4 text-white '>
                 <h1 className='text-lg font-bold'>Indrojit Mondal</h1>
                  <p>Software Engineer</p>
                 </div>
                 
            </div>
            
        </div>
    );
};

export default All;