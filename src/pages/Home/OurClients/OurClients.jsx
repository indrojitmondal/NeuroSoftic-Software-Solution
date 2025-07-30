import React from 'react';
import Marquee from "react-fast-marquee";
import tenderWise from './logos/tenderWise.png';
import denoWatts from './logos/denowatts.svg';
import fundDei from './logos/funddei.png';
import tutorWise from './logos/tutorWise.png';
import m360Ict from './logos/m360.jpg';
import res360 from './logos/res360.jpg';
import nifty from './logos/nifty.jpg';

const OurClients = () => {
  const logos = [
    { src: tenderWise },
    { src: denoWatts },
    { src: fundDei },
    { src: tutorWise },
    { src: m360Ict },
    {src: res360},
    {src: nifty}

  ];

  return (
    <div className=' py-10 '>
      <h1 className='text-4xl font-bold text-center'>
        <span className='text-[#1A66A1]'>Our</span>{' '}
        <span className='text-[#EB6243]'>Clients</span>
      </h1>

      <div className=''>
        <Marquee pauseOnHover={true} speed={50} gradient={false}>
          {logos.map((logo, index) => (
            <div key={index} className=" mx-8">
              <img
                className='w-40 h-40 object-contain'
                src={logo.src}
                alt={`logo-${index}`}
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default OurClients;
