import React, { useState } from 'react';
import posImage from './Images/pos.jpg'; // Replace with your actual image path
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';
import { Link, useNavigate } from 'react-router';

const POSSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleDemo =()=>{
    navigate('/ready-products/pos-software');
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })
  }
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={posImage} alt="Point of Sale System" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Point of Sale (POS) System</h2>
          <p className="text-gray-700 mb-6">
            Run your retail or restaurant business with a fast, reliable, and user-friendly POS system. Manage sales, inventory, and customers in real-time, all from one platform.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Fast Billing & Invoicing',
              'Barcode & QR Code Scanning',
              'Inventory Sync with E-commerce',
              'Multiple Payment Methods',
              'Customer & Staff Management',
              'Sales Reporting & Analytics'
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

export default POSSection;
