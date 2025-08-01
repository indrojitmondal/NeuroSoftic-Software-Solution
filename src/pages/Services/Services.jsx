import React from 'react';
import ExploreCategory from './ExploreCategory/ExploreCategory';
import { Helmet } from 'react-helmet-async';
import OurTechStack from '../Home/OurTechStack/OurTechStack'
import HeadLine from '../../components/HeadLine/HeadLine';
import DevelopmentProcess from '../Home/DevelopmentProcess/DevelopmentProcess';
const Services = () => {
  return (
    <div>
       <Helmet>
       <title>Services – Neurosoftic Software Solution</title>
       </Helmet>
       <HeadLine heading={'Services'} subHeading={' Explore our wide range of professional services crafted to meet your digital needs.'}></HeadLine>
      {/* <div className="w-full py-10 px-6 bg-[#2F88A7] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl  font-bold mb-4">Our Services</h1>
          <p className="text-lg md:text-xl mb-6">
            Explore our wide range of professional services crafted to meet your digital needs.
          </p>
         
        </div>
      </div> */}

      <ExploreCategory></ExploreCategory>
      <OurTechStack></OurTechStack> 
      <DevelopmentProcess></DevelopmentProcess>
      
    </div>
  );
};

export default Services;