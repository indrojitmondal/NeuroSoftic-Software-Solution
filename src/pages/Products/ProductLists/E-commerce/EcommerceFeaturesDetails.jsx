import React from 'react';
import {
  FaStore,
  FaCreditCard,
  FaShoppingCart,
  FaUsers,
  FaMobileAlt,
  FaChartPie,
} from 'react-icons/fa';

const ecommerceFeatures = [
  {
    icon: <FaStore className="text-[#E86441] text-3xl" />,
    title: 'Product Management',
    description:
      'Add, edit, categorize, and showcase products with images, pricing, discounts, and inventory details.',
  },
  {
    icon: <FaCreditCard className="text-[#E86441] text-3xl" />,
    title: 'Secure Payments',
    description:
      'Integrate with trusted gateways like Stripe, PayPal, SSLCommerz, and more for seamless transactions.',
  },
  {
    icon: <FaShoppingCart className="text-[#E86441] text-3xl" />,
    title: 'Order Management',
    description:
      'Track orders, process returns, manage shipping, and notify customers in real-time.',
  },
  {
    icon: <FaUsers className="text-[#E86441] text-3xl" />,
    title: 'Customer Management',
    description:
      'Enable account creation, track customer activity, manage feedback, and send personalized offers.',
  },
  {
    icon: <FaMobileAlt className="text-[#E86441] text-3xl" />,
    title: 'Responsive Storefront',
    description:
      'Your store looks beautiful and functions perfectly across desktops, tablets, and mobile devices.',
  },
  {
    icon: <FaChartPie className="text-[#E86441] text-3xl" />,
    title: 'Analytics & Reports',
    description:
      'Monitor sales, traffic, product performance, and customer behavior to make informed decisions.',
  },
];

const EcommerceFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          E-commerce Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {ecommerceFeatures.map((feature, index) => (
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

export default EcommerceFeaturesDetails;
