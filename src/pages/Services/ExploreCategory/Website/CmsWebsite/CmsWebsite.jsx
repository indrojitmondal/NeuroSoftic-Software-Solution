import React from 'react';
import cmsImage from './Images/cms.jpg'; 

const CmsWebsite = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Text Section */}
        <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
             Responsive Website & CMS Development
          </h2>
          <p className="text-gray-700 text-lg">
            We craft fast, responsive websites powered by powerful CMS platforms, giving you full control over your content without needing to code.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Mobile-friendly, SEO-optimized design</li>
            <li>CMS options: WordPress, Strapi, or custom-built</li>
            <li>Easy admin panel for non-tech users</li>
            <li>Blog, portfolio, product pages, and more</li>
            <li>Performance-optimized with clean code</li>
          </ul>

          <p className="text-gray-700">
            Perfect for businesses, content creators, and organizations looking to maintain a beautiful online presence with ease.
          </p>
        </div>

        

         {/* Image Section */}
         <div className="w-full">
          <img
            src={cmsImage}
            alt="Responsive Website & CMS Development"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>

        {/* Text Section */}
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
             Responsive Website & CMS Development
          </h2>
          <p className="text-gray-700 text-lg">
            We craft fast, responsive websites powered by powerful CMS platforms, giving you full control over your content without needing to code.
          </p>

          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Mobile-friendly, SEO-optimized design</li>
            <li>CMS options: WordPress, Strapi, or custom-built</li>
            <li>Easy admin panel for non-tech users</li>
            <li>Blog, portfolio, product pages, and more</li>
            <li>Performance-optimized with clean code</li>
          </ul>

          <p className="text-gray-700">
            Perfect for businesses, content creators, and organizations looking to maintain a beautiful online presence with ease.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CmsWebsite;
