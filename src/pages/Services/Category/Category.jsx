import React from 'react';
import { Link } from 'react-router';
import {
  FaGlobe,
  FaMobileAlt,
  FaCode,
  FaBrain,
  FaBriefcase,
  FaVial,
  FaPalette,
  FaChartLine,
  FaVideo,
  FaServer,       // for Domain & Hosting
  FaHandsHelping, // for IT Consultation
  FaNetworkWired  // for Networking Support
} from 'react-icons/fa';
const services = [
  {
    id: 1,
    icon: <FaGlobe className="text-2xl text-blue-600" />,
    title: 'Website & Software Development',
    link: '/services/web-development',
  },
  {
    id: 2,
    icon: <FaMobileAlt className="text-2xl text-green-600" />,
    title: 'Mobile App Development',
    link: '/services/mobile-app',
  },
  {
    id: 3,
    icon: <FaCode className="text-2xl text-purple-600" />,
    title: 'API Integration & Development',
    link: '/services/api-development',
  },
  {
    id: 4,
    icon: <FaBrain className="text-2xl text-pink-600" />,
    title: 'Scraping, AI & Machine Learning',
    link: '/services/ai-ml',
  },
  {
    id: 5,
    icon: <FaBriefcase className="text-2xl text-yellow-600" />,
    title: 'Portfolio & Personal Websites',
    link: '/services/portfolio-websites',
  },
  {
    id: 6,
    icon: <FaVial className="text-2xl text-red-600" />,
    title: 'Software & QA Testing',
    link: '/services/software-testing',
  },
  {
    id: 7,
    icon: <FaPalette className="text-2xl text-indigo-600" />,
    title: 'UI/UX Design & Development',
    link: '/services/ui-ux-design',
  },
  {
    id: 8,
    icon: <FaChartLine className="text-2xl text-emerald-600" />,
    title: 'SEO & Digital Marketing',
    link: '/services/seo-digital-marketing',
  },
  {
    id: 9,
    icon: <FaVideo className="text-2xl text-orange-600" />,
    title: 'Graphics & Video Editing',
    link: '/services/graphics-video',
  },
  {
    id: 10,
    icon: <FaServer className="text-2xl text-cyan-600" />,
    title: 'Domain & Hosting Services',
    link: '/services/hosting',
  },
  {
    id: 11,
    icon: <FaHandsHelping className="text-2xl text-fuchsia-600" />,
    title: 'IT Consultation',
    link: '/services/it-consultation',
  },
  {
    id: 12,
    icon: <FaNetworkWired className="text-2xl text-lime-600" />,
    title: 'Networking Support',
    link: '/services/networking',
  },
];


const handleServices =(service)=>{
     console.log(service);
}

const  Category = () => {
  return (
    <div className="w-[90%] mx-auto py-5">
        
        
  
      <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, index) => (
          <a
             
            href={service.link}
        
         
            key={index}
            className="border  rounded-2xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transition duration-300 bg-gray-200 text-center"
          >
            <div className="flex justify-center mb-3">
              {service.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Category;