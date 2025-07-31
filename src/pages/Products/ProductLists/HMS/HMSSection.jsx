import React, { useState } from 'react';
import hmsImage from './Images/hotel.jpg'; // Replace with your HMS image path
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';

const HMSSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={hmsImage} alt="Hotel Management System" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">
            Hotel Management System (HMS)
          </h2>
          <p className="text-gray-700 mb-6">
            Simplify hotel operations with our comprehensive HMS. Manage bookings, room availability, staff, billing, and guest services seamlessly.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Room Booking & Reservation',
              'Front Desk & Check-in/Check-out',
              'Housekeeping Management',
              'Billing & Invoicing',
              'Staff & Shift Scheduling',
              'Guest Feedback & Analytics',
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

export default HMSSection;
