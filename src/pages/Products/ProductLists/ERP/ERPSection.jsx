import React, { useState } from 'react';
import erpImage from './Images/erp.jpg';
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';
import { Link, useNavigate } from 'react-router';

const ERPSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleDemo =()=>{
    navigate('/ready-products/erp');
    window.scrollTo({
      top:0,
      behavior: 'auto'
    })
  }
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={erpImage} alt="ERP Solution" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Enterprise Resource Planning (ERP)</h2>
          <p className="text-gray-700 mb-6">
            Streamline your business operations with our all-in-one ERP solution. Manage inventory, finance, HR, sales, and customer data in a unified system that’s easy to use and scalable.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Inventory & Stock Management',
              'Human Resource Management',
              'Sales & CRM Integration',
              'Accounting & Financial Reports',
              'User Roles & Permissions',
              'Real-time Data Analysis'
            ].map((feature, i) => (
              <li key={i} className="flex items-center text-gray-800">
                <FaCheckCircle className="text-green-500 mr-2" />
                {feature}
              </li>
            ))}
          </ul>

          <Link
            onClick={() => handleDemo()}
            className="bg-[#E86441] hover:bg-[#4766C5] text-white px-6 py-3 rounded-full transition duration-300"
          >
            Get a Demo
          </Link>
        </div>
      </div>

      {/* Show Modal */}
      {isModalOpen &&
      
      <BookNowModal onClose= {()=> setIsModalOpen(false)} ></BookNowModal>
     
     }
    </section>
  );
};

export default ERPSection;
