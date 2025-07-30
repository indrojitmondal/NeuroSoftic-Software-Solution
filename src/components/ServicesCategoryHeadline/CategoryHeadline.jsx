import React from 'react';

const CategoryHeadline = ({heading}) => {
    return (
      
             <div className="w-full py-5 px-6 bg-[#C8DBE2] text-black text-center">
        <div className="max-w-4xl mx-auto space-y-2">
          {/* <h1 className="text-3xl  font-bold ">Explore <span className=''>Our</span>  <span className=''>Services </span> </h1>
           */}
          <h1 className="text-2xl text-[#EB6243] font-bold ">{heading}</h1>
          <p className="text-base ">
          Experience how our expertise turns your challenges into success through innovative and tailored service solutions.
          </p>
         
        </div>
            </div>
      
    );
};

export default CategoryHeadline;