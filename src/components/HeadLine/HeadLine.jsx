import React from 'react';

const HeadLine = ({heading, subHeading}) => {
    return (
        <div>
             <div className="w-full py-5 px-6 bg-[#c8dbe2] text-black text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-3xl   font-bold "> <span className='text-[#126EAA]'>Our</span>  <span className='text-[#EB6243]'> {heading}</span></h1>
          <p className="text-lg md:text-xl ">
            {subHeading}
          </p>
         
        </div>
      </div>
        </div>
    );
};

export default HeadLine;