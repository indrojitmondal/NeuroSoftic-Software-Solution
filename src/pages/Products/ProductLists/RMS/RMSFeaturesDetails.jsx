import React from 'react';
import {
  FaUtensils,
  FaClipboardList,
  FaUsersCog,
  FaCashRegister,
  FaComments,
  FaChartBar,
} from 'react-icons/fa';

const rmsFeatures = [
  {
    icon: <FaUtensils className="text-[#E86441] text-3xl" />,
    title: 'Order & Table Management',
    description:
      'Easily manage dine-in, takeaway, and delivery orders with efficient table allocation.',
  },
  {
    icon: <FaClipboardList className="text-[#E86441] text-3xl" />,
    title: 'Menu & Inventory Control',
    description:
      'Update menus, track ingredient stock, and automate inventory alerts to reduce waste.',
  },
  {
    icon: <FaUsersCog className="text-[#E86441] text-3xl" />,
    title: 'Staff Scheduling & Roles',
    description:
      'Assign shifts, manage roles, and monitor staff performance seamlessly.',
  },
  {
    icon: <FaCashRegister className="text-[#E86441] text-3xl" />,
    title: 'Billing & Payment Processing',
    description:
      'Generate bills quickly, accept multiple payment options, and manage refunds efficiently.',
  },
  {
    icon: <FaComments className="text-[#E86441] text-3xl" />,
    title: 'Customer Feedback & Loyalty',
    description:
      'Collect reviews, manage loyalty programs, and engage customers for repeat business.',
  },
  {
    icon: <FaChartBar className="text-[#E86441] text-3xl" />,
    title: 'Real-time Sales Analytics',
    description:
      'Track sales trends, popular dishes, and peak hours to optimize operations.',
  },
];

const RMSFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          Restaurant Management Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {rmsFeatures.map((feature, index) => (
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

export default RMSFeaturesDetails;
