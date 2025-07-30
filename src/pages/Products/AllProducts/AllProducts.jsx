import React from 'react';
import erpImage from './Images/erp.jpg'
import hrmImage from './Images/hrm.jpg'
import eCommerceImage from './Images/ecommerce.jpg'
import posImage from './Images/pos.jpg'
import eimsImage from './Images/eims.jpg'
import lmsImage from './Images/lms.jpg'
import crmImage from './Images/crm.jpg'
import hotelImage from './Images/hotel.jpg'
import resImage from './Images/res.jpg'
import { Link } from 'react-router';

const AllProducts = () => {
  const products= [
    {
      title: 'Enterprise Resource Planning(ERP)',
      image: erpImage,
      link: '/products/sss'
    },
    {
      title: 'Human Resource Management (HRM)',
      image: hrmImage,
      link: '/products/sss'
    }
    ,
    {
      title: 'E-commerce',
      image: eCommerceImage,
      link: '/products/sss'
    },
    
    {
      title: 'Point of Sell (POS)',
      image: posImage,
      link: '/products/sss'
    },
    {
      title: 'Education Management Information System (EMIS)',
      image: eimsImage,
      link: '/products/sss'
    },
    {
      title: 'Learning Management System(LMS)',
      image: lmsImage,
      link: '/products/sss'
    },
    {
      title: 'Customer Relationship Management (CRM)',
      image: crmImage,
      link: '/products/sss'
    },
    {
      title: 'Hotel Management System',
      image: hotelImage,
      link: '/products/sss'
    },
    {
      title : 'Restaurant Management System',
      image: resImage,
      link: '/products/sss'
    }
  ]
  return (
    <div className='w-[90%] mt-4 mx-auto'>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
         
        {
         products.map((product, index)=>(
          <div 
           
          key={index}
          className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
        >
          <div  className="relative hover:text-[#FFC107] block w-full h-52 overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full   object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </div>

          <div  className="p-5 flex flex-col items-center text-center">
            
           <div >
             <Link to={product.link} className="text-xl flex items-center gap-2 hover:underline font-semibold hover:text-[#FFC107] text-gray-800 mb-4">{product.title}
              </Link>

              

              <Link
              to={product.link}
              className="inline-block bg-[#2F88A7]   text-white px-4 py-1 rounded-full hover:bg-[#357e99] transition"
            >
              Explore
            
            </Link>  
           </div>
         
          </div>
        </div>
         ))
           

        }

      </div>
         
    </div>
  );
};

export default AllProducts;