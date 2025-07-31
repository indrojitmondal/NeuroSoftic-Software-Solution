import React, { useState } from 'react';
import { Link } from 'react-router';
import erpImage from './Images/erp.jpg'
import hrmImage from './Images/hrm.png'
import eCommerceImage from './Images/ecommerce.jpg'
import posImage from './Images/pos.jpg'
import eimsImage from './Images/eims.jpg'
import lmsImage from './Images/lms.jpg'
import crmImage from './Images/crm.jpg'
import hotelImage from './Images/hotel.jpg'
import resImage from './Images/res.jpg'
import { FaLocationArrow } from 'react-icons/fa';

const productsAll = [
  {
    id: 1,
    title: 'Enterprise Resource Planning(ERP)',
    image: erpImage,
    link: '/products/ERP',
  },
  {
    id: 2,
    title: 'Human Resource Management (HRM)',
    image: hrmImage,
    link: '/products/HRM',
  },
  {
    id: 3,
    title: 'E-commerce',
    image: eCommerceImage,
    link: '/products/e-commerce',
  },
  {
    id: 4,
    title: 'Point of Sell (POS)',
    image: posImage,
    link: '/products/POS',
  },
  {
    id: 5,
    title: 'Education Management Information System (EMIS)',
    image: eimsImage,
    link: '/products/EMIS',
  },
  {
    id: 6,
    title: 'Learning Management System(LMS)',
    image: lmsImage,
    link: '/products/LMS',
  },
  {
    id: 7,
    title: 'Customer Relationship Management (CRM)',
    image: crmImage,
    link: '/products/CRM',
  },
  {
    id: 8,
    title: 'Hotel Management System',
    image: hotelImage,
    link: '/products/HMS',
  },
  {
    id: 9,
    title: 'Restaurant Management System',
    image: resImage,
    link: '/products/RMS',
  }
];


const AllProducts = () => {
  const [products, setProducts] = useState(productsAll.slice(0, 6));
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    if (expanded) {
      setProducts(productsAll.slice(0, 6));
      window.scrollTo({ top: 0 });
    } else {
      setProducts(productsAll);
    }
    setExpanded(!expanded);
  };

  return (
    <div className="w-[90%] mx-auto py-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products?.map((service, index) => (
          <div
            key={index}
            className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
          >
            {/* Image with aspect ratio */}
            <div className="relative hover:text-[#FFC107] block w-full aspect-[4/3] overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
            </div>

            <div className="p-5 flex flex-col items-center text-center">
              <div>
                <Link
                  to={service.link}
                  className="text-xl flex items-center gap-2 hover:underline text-[#2F88A7] font-semibold hover:text-[#EB6243] mb-4"
                >
                  {service.title}
                </Link>

                <Link
                  to={service.link}
                  className="inline-flex gap-4 items-center bg-[#2F88A7] text-white px-4 py-1 rounded-full hover:bg-[#EB6243] transition"
                >
                  Explore
                  <FaLocationArrow />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toggle Button */}
      <div className="text-center mt-4">
        <button
          onClick={handleToggle}
          className="btn btn-primary border-0 bg-[#F25928]"
        >
          {expanded ? 'See Top Products' : 'More Products'}
        </button>
      </div>
    </div>
  );
};

export default AllProducts;
