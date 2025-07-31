import React, { useState } from 'react';
import hrmImage from './Images/hrm.png'; // Replace with your actual HRM image path
import { FaCheckCircle } from 'react-icons/fa';
import BookNowModal from '../../../../components/BookNowModal/BookNowModal';

const HRMSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img src={hrmImage} alt="HRM Solution" className="rounded-xl shadow-lg w-full" />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Human Resource Management (HRM)</h2>
          <p className="text-gray-700 mb-6">
            Simplify your HR operations with our comprehensive HRM system. From employee onboarding to payroll and performance tracking, manage everything in one place efficiently.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              'Employee Information Management',
              'Attendance & Leave Tracking',
              'Payroll Automation',
              'Performance Reviews',
              'Recruitment Workflow',
              'Document & Compliance Management'
            ].map((feature, index) => (
              <li key={index} className="flex items-center text-gray-800">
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

      {/* Modal Display */}
      {isModalOpen && <BookNowModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};

export default HRMSection;
