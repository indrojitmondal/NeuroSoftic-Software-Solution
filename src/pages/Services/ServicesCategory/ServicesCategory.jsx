import React from 'react';

import { motion } from 'framer-motion';
import './services.css';
import Category from '../Category/Category';




const ServicesCategory = () => {
  return (
    <div>
        <div className='min-h-screen bg-fixed bg-[#2F88A7] services-item bg-cover bg-center py-10'>
      

      <div className='w-[90%] md:w-[80%] mx-auto'>
        {/* <h1 className='text-4xl text-center text-white font-bold py-5'>
          Our  Services 
        </h1> */}
        <h1 className='text-4xl font-bold text-center py-5' > <span className='text-white'>Our</span> <span className='text-[#EB6243]'>Services</span> </h1>
             

        <motion.p
          className='text-white  text-justify mb-10'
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
      
    </div>
  );
};

export default ServicesCategory;