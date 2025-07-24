import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import './services.css';

// ✅ Local images (make sure these exist in /assets or the correct path)
import webAppImg from './images/web.jpg';
import managementImg from './images/management.jpg';
import mobileAppImg from './images/mobileApps.jpg';
import aiImg from './images/models.jpg';
import OurTechStack from '../Home/OurTechStack/OurTechStack';
import Category from './Category/Category';



const Services = () => {
  return (
    <div>
        <div className='min-h-screen bg-fixed bg-[#2F88A7] services-item bg-cover bg-center py-10'>
      <Helmet>
        <title>Services – Neurosoftic Software Solution</title>
      </Helmet>

      <div className='w-[90%] md:w-[80%] mx-auto'>
        <h1 className='text-4xl text-center text-white font-bold py-5'>
          Our Services
        </h1>

        <motion.p
          className='text-white text-justify mb-10'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          Neurosoftic Software Solution is a fast growing software company which
          consists of a team of skilled professional designer and web developer.
          DUPL intends to develop and implement high quality web site and web
          based application as well as total IT solutions at home and abroad.
          We are skilled in developing responsive, SEO and user friendly and
          highly secure dynamic websites, blog, ecommerce and customized web
          application as per clients demand. We also provide hosting and domain
          name service.
        </motion.p>

         <Category></Category>

        
      </div>
    </div> 
      <div>
          <OurTechStack></OurTechStack>
      </div>
    </div>
  );
};

export default Services;