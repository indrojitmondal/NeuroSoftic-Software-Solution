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

const OurTechStack = () => {
  return (
    <div className="py-5 pb-10 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* <h2 className="text-3xl font-bold text-center">Our Tech Stack</h2>
       */}
      <h1 className='text-4xl font-bold text-center'> <span className='text-[#1A66A1]'>Our</span> <span className='text-[#EB6243]'>Tech Stack</span> </h1>
             
      <div className="flex justify-center py-3">
        <p className="text-lg text-center p-4">
          We use secure, high-performance, and scalable technologies
        </p>
      </div>

      <div className="grid grid-cols-1 px-6 mt-4 gap-6 md:grid-cols-3">
        {/* Frontend */}
      
        <Card title="Frontend Development">
    
          <TechItem name="React" icon={<FaReact size={60} className="text-[#3998B6]" />} />
          <TechItem name="Vue" icon={<FaVuejs size={60} className="text-[#33A06F]" />} />
          <TechItem name="Angular" icon={<FaAngular size={60} className="text-[#DD1B16]" />} />
          <TechItem name="NextJs" icon={<RiNextjsFill size={60} />} />
          <TechItem name="Blazor" icon={<SiBlazor size={60} className="text-[#592C8C]" />} />
          <TechItem name="Bootstrap" icon={<FaBootstrap size={60} className="text-[#8812FC]" />} />
          <TechItem name="Jquery" icon={<DiJqueryLogo size={60} className="text-[#0769AD]" />} />
          <TechItem name="Tailwind" icon={<SiTailwindcss size={60} className="text-cyan-400" />} />
          <TechItem name="DaisyUI" icon={<SiDaisyui size={60} className="text-[#FFCD2D]" />} />
          
        </Card>
     
        

        {/* Backend */}
        <Card title="Backend Development">
          <TechItem name="Laravel" icon={<FaLaravel size={60} className="text-red-400" />} />
          <TechItem name="NodeJs" icon={<FaNode size={60} className="text-[#2D692C]" />} />
          <TechItem name="Django" icon={<SiDjango size={60} className="text-[#0C4B33]" />} />
          <TechItem name="Flask" icon={<SiFlask size={60} className="text-[#7FBFDC]" />} />
          <TechItem name="ASP.NET" icon={<SiDotnet size={60} className="text-[#7FBFDC]" />} />
          <TechItem name="Java Spring" icon={<SiSpring size={60} className="text-[#5BB230]" />} />
          
          <TechItem name="NextJs" icon={<RiNextjsFill size={60} />} />
          <TechItem name="TypeScript" icon={<SiTypescript size={60} className="text-[#3178C6]" />} />
          <TechItem name="NestJS" icon={<SiNestjs size={60} className="text-[#EA2856]" />} />
         
        </Card>

        {/* Database */}
        <Card title="Database">
          <TechItem name="PostgreSQL" icon={<SiPostgresql size={60} className="text-[#31648C]" />} />
          <TechItem name="MySQL" icon={<SiMysql size={60} className="text-[#42759C]" />} />
          <TechItem name="MongoDB" icon={<SiMongodb size={60} className="text-[#69A746]" />} />
          <TechItem name="MS-SQL" icon={<DiMsqlServer size={60} className="text-red-400" />} />
          <TechItem name="Oracle" icon={<SiOracle size={60} className="text-red-400" />} />
          <TechItem name="MariaDB" icon={<SiMariadb size={60} className="text-[#C0765A]" />} />
          <TechItem name="Redis" icon={<SiRedis size={60} className="text-red-400" />} />
          <TechItem name="Neo4J" icon={<SiNeo4J size={60} className="text-green-300" />} />
          <TechItem name="Cockroach DB" icon={<SiCockroachlabs size={60} className="text-[#6933FF]" />} />
         
        </Card>

        {/* ORMs */}
        <Card title="ORMS">
          <TechItem name="Prisma" icon={<SiPrisma size={60} className="text-[#31648C]" />} />
          
          <TechItem name="Knex" icon={<SiKnexdotjs size={60} className="text-[#FF8144]" />} />
         
          <TechItem name="SQLAlchemy" icon={<SiSqlalchemy size={60} className="text-[#778877]" />} />
         
          <TechItem name="DJango ORM" icon={<SiDjango size={60} className="text-[#778877]" />} />
         <TechItem name="Type ORM" icon={<SiTypeorm size={60} className="text-[#778877]" />} />
         
                
          <TechItem
            name="PyMongo"
            icon={
              <div className="flex gap-2">
                <SiMongodb size={40} className="text-[#47A248]" />
                <SiPython size={40} className="text-[#3776AB]" />
              </div>
            }
          />
        </Card>

        {/* Languages */}
        <Card title="Languages">
          <TechItem name="C#" icon={<TbBrandCSharp size={60} className="text-[#512BD4]" />} />
          <TechItem name="PHP" icon={<SiPhp size={60} className="text-[#FF8144]" />} />
          <TechItem name="TypeScript" icon={<SiTypescript size={60} className="text-[#3178C6]" />} />
          <TechItem name="JavaScript" icon={<SiJavascript size={60} className="text-[#FCDC00]" />} />
          <TechItem name="Python" icon={<SiPython size={60} className="text-[#3776AB]" />} />
          <TechItem name="Java" icon={<FaJava size={60} className="text-[#3776AB]" />} />
        
        </Card>

        {/* Real Time */}
        <Card title="Real Time Communication">
          <TechItem name="Firebase" icon={<IoLogoFirebase size={60} className="text-[#DD2C00]" />} />
         
          <TechItem
            name="WebSocket"
            icon={<img src="/webSocket.png" className="w-14 h-14" alt="WebSocket" />}
          />
          <TechItem
            name="SignalR"
            icon={<img src="/signalIR.png" className="w-14 h-14" alt="SignalR" />}
          />
           <TechItem name="Web RTK" icon={<SiRedux  size={60} className="text-[#7B5EA7]" />} />
          <TechItem name="MQTT" icon={<SiMqtt  size={60} className="text-[#881E4F]" />} />
         
          <TechItem name="SIP" icon={<FaShip  size={60} className="text-green-400" />} />
         
        </Card> 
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

        {/* Data Scraping & AI */}
        <Card title="Data Scraping & AI">
          <TechItem name="Selenium" icon={<SiSelenium size={60} className="text-[#01AE00]" />} />
          <TechItem
            name="Puppeteer"
            icon={<SiPuppeteer size={60} className="text-[#5CC4F0]" />}
         
         />
         <TechItem
            name="Numpy"
            icon={<SiNumpy size={60} className="text-[#4D77CF]" />}
         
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

export default OurTechStack;
