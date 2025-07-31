import React from 'react';
import {
  FaUsers,
  FaChartLine,
  FaBullhorn,
  FaHeadset,
  FaFileInvoice,
  FaEnvelopeOpenText,
} from 'react-icons/fa';

const crmFeatures = [
  {
    icon: <FaUsers className="text-[#E86441] text-3xl" />,
    title: 'Lead & Contact Management',
    description:
      'Organize and track customer leads and contacts with detailed profiles and interaction history.',
  },
  {
    icon: <FaChartLine className="text-[#E86441] text-3xl" />,
    title: 'Sales Pipeline Tracking',
    description:
      'Visualize and manage sales pipelines to forecast revenue and close deals faster.',
  },
  {
    icon: <FaBullhorn className="text-[#E86441] text-3xl" />,
    title: 'Marketing Automation',
    description:
      'Automate email campaigns, follow-ups, and customer segmentation for targeted marketing.',
  },
  {
    icon: <FaHeadset className="text-[#E86441] text-3xl" />,
    title: 'Customer Support & Ticketing',
    description:
      'Manage support tickets efficiently to resolve customer issues and improve satisfaction.',
  },
  {
    icon: <FaFileInvoice className="text-[#E86441] text-3xl" />,
    title: 'Analytics & Reporting',
    description:
      'Gain insights on sales performance, customer behavior, and campaign effectiveness.',
  },
  {
    icon: <FaEnvelopeOpenText className="text-[#E86441] text-3xl" />,
    title: 'Email & Social Media Integration',
    description:
      'Connect your CRM with email and social media platforms to streamline communication.',
  },
];

const CRMFeaturesDetails = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1E3A8A] mb-12">
          CRM Feature Highlights
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {crmFeatures.map((feature, index) => (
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

export default CRMFeaturesDetails;
