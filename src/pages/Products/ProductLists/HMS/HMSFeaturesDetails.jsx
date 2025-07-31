import React from 'react';
import {
  FaBed,
  FaConciergeBell,
  FaBroom,
  FaFileInvoiceDollar,
  FaUsersCog,
  FaChartBar,
} from 'react-icons/fa';

const hmsFeatures = [
  {
    icon: <FaBed className="text-[#E86441] text-3xl" />,
    title: 'Room Booking & Reservation',
    description:
      'Manage room availability, reservations, cancellations, and confirmations with ease.',
  },
  {
    icon: <FaConciergeBell className="text-[#E86441] text-3xl" />,
    title: 'Front Desk & Check-in/Check-out',
    description:
      'Streamline guest check-ins and check-outs for a smooth front desk operation.',
  },
  {
    icon: <FaBroom className="text-[#E86441] text-3xl" />,
    title: 'Housekeeping Management',
    description:
      'Schedule and track housekeeping tasks to maintain high standards of cleanliness.',
  },
  {
    icon: <FaFileInvoiceDollar className="text-[#E86441] text-3xl" />,
    title: 'Billing & Invoicing',
    description:
      'Generate bills, process payments, and manage invoices quickly and accurately.',
  },
  {
    icon: <FaUsersCog className="text-[#E86441] text-3xl" />,
    title: 'Staff & Shift Scheduling',
    description:
      'Organize staff schedules, shifts, and roles to optimize hotel operations.',
  },
  {
    icon: <FaChartBar className="text-[#E86441] text-3xl" />,
    title: 'Guest Feedback & Analytics',
    description:
      'Collect guest feedback and analyze service quality to improve guest satisfaction.',
  },
];

const HMSFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          Hotel Management Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {hmsFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex items-start space-x-5 bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div>{feature.icon}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HMSFeaturesDetails;
