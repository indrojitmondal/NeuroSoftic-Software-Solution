import React from 'react';
import {
  FaCashRegister,
  FaBarcode,
  FaSyncAlt,
  FaCreditCard,
  FaUserFriends,
  FaChartLine,
} from 'react-icons/fa';

const posFeatures = [
  {
    icon: <FaCashRegister className="text-[#E86441] text-3xl" />,
    title: 'Fast Billing & Invoicing',
    description:
      'Create and print invoices instantly. Handle walk-in, dine-in, or online orders with minimal effort.',
  },
  {
    icon: <FaBarcode className="text-[#E86441] text-3xl" />,
    title: 'Barcode & QR Code Scanning',
    description:
      'Speed up product identification using built-in barcode or QR code scanning functionality.',
  },
  {
    icon: <FaSyncAlt className="text-[#E86441] text-3xl" />,
    title: 'Inventory Sync with Online Store',
    description:
      'Connect your POS system to your e-commerce backend to automatically update stock levels.',
  },
  {
    icon: <FaCreditCard className="text-[#E86441] text-3xl" />,
    title: 'Multiple Payment Methods',
    description:
      'Accept cash, cards, mobile wallets, and even split payments for maximum flexibility.',
  },
  {
    icon: <FaUserFriends className="text-[#E86441] text-3xl" />,
    title: 'Customer & Staff Profiles',
    description:
      'Maintain customer loyalty data and manage staff activities with individual access roles.',
  },
  {
    icon: <FaChartLine className="text-[#E86441] text-3xl" />,
    title: 'Sales Reports & Performance',
    description:
      'Generate detailed reports to analyze product sales, employee performance, and profit trends.',
  },
];

const POSFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          POS Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {posFeatures.map((feature, index) => (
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

export default POSFeaturesDetails;
