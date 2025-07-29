import React from 'react';
import {
  FaAngular,
  FaBootstrap,
  FaLaravel,
  FaNode,
  FaVuejs,
  FaReact,
  FaFlutter,
  FaAndroid,
  FaJava,
  FaShip,
} from 'react-icons/fa6';
import { RiNextjsFill } from 'react-icons/ri';
import {
  SiDotnet,
  SiFlask,
  SiJavascript,
  SiKnexdotjs,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiTypescript,
  SiBlazor,
  SiMongodb,
  SiTailwindcss,
  SiDaisyui,
  SiDjango,
  SiNestjs,
  SiSelenium,
  SiSpring,
  SiOracle,
  SiMariadb,
  SiRedis,
  SiNeo4J,
  SiCockroachlabs,
  SiSqlalchemy,
  SiTypeorm,
  SiRedux,
  SiMqtt,
  SiPuppeteer,
  SiNumpy,
} from 'react-icons/si';
import { DiJqueryLogo, DiMsqlServer } from 'react-icons/di';
import { TbBrandCSharp } from 'react-icons/tb';
import { IoLogoFirebase } from 'react-icons/io5';

const MobileAppTechStack = () => {
  return (
    <div className="py-5 pb-10 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* <h2 className="text-3xl font-bold text-center">Our Tech Stack</h2>
       */}
      <h1 className='text-4xl font-bold text-center'> <span className='text-[#1A66A1]'>Our</span> <span className='text-[#EB6243]'> Mobile App Tech Stack</span> </h1>
             
      <div className="flex justify-center py-3">
        <p className="text-lg">
          We use secure, high-performance, and scalable technologies
        </p>
      </div>

      <div className="grid grid-cols-1 px-6 mt-4 gap-6 md:grid-cols-2">
     
     
         {/* Mobile Application */}
         <Card title="Mobile App Development">
          <TechItem name="Flutter" icon={<FaFlutter size={60} className="text-[#5CC4F0]" />} />
          <TechItem
            name="React Native"
            icon={<FaReact size={60} className="text-[#5CC4F0]" />}
         
         />
          <TechItem
            name="Android Studio"
            icon={<FaAndroid size={60} className="text-[#50B054]" />}
         
          />
        </Card> 

       

      


      

       

      

         {/* Payment Gateway*/}
         <Card title="Payment Gateway">
        
         <TechItem
            name="SSLCommerz"
            icon={<img src="/ssl.png" className="w-14 h-14" alt="WebSocket" />}
        
          />
          <TechItem
            name="ShurjoPay"
            icon={<img src="/shurjoPay.png" className="w-14 h-14" alt="WebSocket" />}
        
          />
          <TechItem
            name="AmarPay"
            icon={<img src="/aamarpay_logo.png" className="w-14 h-14" alt="WebSocket" />}
        
          />
        </Card> 

      </div>
    </div>
  );
};

// Reusable Card component
const Card = ({ title, children }) => (
  <div className="border bg-base-200 shadow-lg rounded-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl border-gray-400 p-4">
    <h1 className="text-center border border-gray-300 p-4 font-bold">{title}</h1>
    <div className="grid grid-cols-3 border border-gray-300  gap-4 p-4 text-center">{children}</div>
  </div>
);

// Reusable TechItem component with name above icon
const TechItem = ({ name, icon }) => (
   
        <div className="flex border border-gray-300 p-2   flex-col items-center space-y-2">
    
        {icon}
         <p className="font-bold">{name}</p>
      
       </div>
);

export default MobileAppTechStack;
