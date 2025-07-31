import React, { useState } from 'react';
import rmsImage from './Images/res.jpg'; // Replace with your RMS image path
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';

const RMSSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={rmsImage} alt="Restaurant Management System" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">
            Restaurant Management System (RMS)
          </h2>
          <p className="text-gray-700 mb-6">
            Streamline your restaurant operations with our RMS. Manage orders, table bookings, inventory, staff, and billing—all from one powerful platform.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Order & Table Management',
              'Menu & Inventory Control',
              'Staff Scheduling & Roles',
              'Billing & Payment Processing',
              'Customer Feedback & Loyalty',
              'Real-time Sales Analytics',
            ].map((feature, i) => (
              <li key={i} className="flex items-center text-gray-800">
                <FaCheckCircle className="text-green-500 mr-2" />
                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#E86441] hover:bg-[#4766C5] text-white px-6 py-3 rounded-full transition duration-300"
          >
            Get a Demo
          </button>
        </div>
      </div>

      {isModalOpen && <BookNowModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};

export default RMSSection;
