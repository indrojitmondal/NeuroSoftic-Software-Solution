import React, { useState } from 'react';
import ecommerceImage from './Images/ecommerce.jpg'; // Update this path to your image
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';
import { Link, useNavigate } from 'react-router';

const EcommerceSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleDemo = ()=>{
     navigate('/ready-products/e-commerce');
  
     window.scrollTo({
      top: 0,
      behavior: 'auto'
     })
  }
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={ecommerceImage} alt="E-commerce Solutions" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">E-commerce Solutions</h2>
          <p className="text-gray-700 mb-6">
            Launch and grow your online store with our powerful e-commerce platform. Seamlessly manage products, orders, payments, and customer experiences across all devices.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Product & Category Management',
              'Secure Payment Integration',
              'Order & Inventory Control',
              'Customer Accounts & Reviews',
              'Mobile-Friendly Storefront',
              'Real-time Analytics & Reports'
            ].map((feature, index) => (
              <li key={index} className="flex items-center text-gray-800">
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

      {/* Modal */}
      {isModalOpen && <BookNowModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};

export default EcommerceSection;
