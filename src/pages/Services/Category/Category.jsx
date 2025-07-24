import React from 'react';
import { Link } from 'react-router';
import { FaGlobe, FaMobileAlt, FaCode, FaBrain, FaBriefcase, FaVial, FaPalette, FaChartLine, FaVideo } from 'react-icons/fa';

const services = [
  {
    icon: <FaGlobe className="text-2xl text-blue-600" />,
    title: 'Website & Software Development',
    link: '/services/web-development',
  },
  {
    icon: <FaMobileAlt className="text-2xl text-green-600" />,
    title: 'Mobile App Development',
    link: '/services/mobile-app',
  },
  {
    icon: <FaCode className="text-2xl text-purple-600" />,
    title: 'API Integration & Development',
    link: '/services/api-development',
  },
  {
    icon: <FaBrain className="text-2xl text-pink-600" />,
    title: 'Data Scraping, AI & Machine Learning',
    link: '/services/ai-ml',
  },
  {
    icon: <FaBriefcase className="text-2xl text-yellow-600" />,
    title: 'Portfolio & Personal Websites',
    link: '/services/portfolio-websites',
  },
  {
    icon: <FaVial className="text-2xl text-red-600" />,
    title: 'Software & QA Testing',
    link: '/services/software-testing',
  },
  {
    icon: <FaPalette className="text-2xl text-indigo-600" />,
    title: 'UI/UX Design & Development',
    link: '/services/ui-ux-design',
  },
  {
    icon: <FaChartLine className="text-2xl text-emerald-600" />,
    title: 'SEO & Digital Marketing',
    link: '/services/seo-digital-marketing',
  },
  {
    icon: <FaVideo className="text-2xl text-orange-600" />,
    title: 'Graphics & Video Editing',
    link: '/services/graphics-video',
  },
];

const handleServices =(service)=>{
     console.log(service);
}

const  Category = () => {
  return (
    <div className="w-[90%] mx-auto py-5">
      
  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Link onClick={()=>handleServices(service.title)}
            // to={service.link}
            key={index}
            className="border rounded-2xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transition duration-300 bg-white text-center"
          >
            <div className="flex justify-center mb-3">
              {service.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;
