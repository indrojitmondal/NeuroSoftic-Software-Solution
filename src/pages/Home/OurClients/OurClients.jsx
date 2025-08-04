import React from 'react';
import Marquee from "react-fast-marquee";
import tenderWise from './logos/tenderWise.png';
import denoWatts from './logos/denowatts.svg';
import fundDei from './logos/funddei.png';
import tutorWise from './logos/tutorWise.png';
import m360Ict from './logos/m360.jpg';
import res360 from './logos/res360.jpg';
import nifty from './logos/nifty.jpg';
import { Link } from 'react-router';
import HeadLine from '../../../components/HeadLine/HeadLine';

const OurClients = () => {
  const logos = [
    { src: tenderWise, 
      link: 'https://tenderwise.com.bd/'
    },
    { src: denoWatts,
      link: 'https://denowatts.com/'
     },
    { src: fundDei,
      link: 'https://funddei.com/'
     },
    { src: tutorWise,
      link: 'https://tutorwise.com.bd/'
     },
    { src: m360Ict,
      link: 'https://www.m360ict.com/'
     },
    {src: res360 ,
      link: ''
    },
    {src: nifty,
      link: 'https://niftyitsolution.com/'
    }

  ];

  return (
    <div className=''>
    <div className='mt-2 py-5'>
      <h1 className='text-4xl font-bold text-center'>
        <span className='text-[#1A66A1]'>Our</span>{' '}
        <span className='text-[#EB6243]'>Clients</span>
      </h1>
      {/* <HeadLine heading={'Clients'}></HeadLine> */}

      <div className=''>
        <Marquee pauseOnHover={true} speed={50} gradient={false}>
          {logos.map((logo, index) => (
            <div key={index} className=" mx-8">
              <Link target='_blank' to={logo.link}>
              <img
                className='w-40 h-40 object-contain'
                src={logo.src}
                alt={`logo-${index}`}
              />
              </Link>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
    </div>
  );
};

export default OurClients;
