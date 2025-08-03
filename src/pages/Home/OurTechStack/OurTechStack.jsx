import React, { useState } from 'react';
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
import { Link } from 'react-router';
const OurTechStack = () => {
  const stacks = [
    'ALL',
    'Front-End',
    'Back-End',
    'Mobile',
    'Database',
    'Data Scraping & AI',
    'ORMS',
    'Communication',
    'Payment Gateway',
  ];

  // const technologies = [
  //   {
  //     category: 'Front-End',
  //     content: [
  //       { name: 'React', icon: <FaReact size={60} className="text-[#3998B6]" /> },
  //       { name: 'Vue', icon: <FaVuejs size={60} className="text-[#33A06F]" /> },
  //       { name: 'Angular', icon: <FaAngular size={60} className="text-[#DD1B16]" /> },
  //       { name: 'NextJs', icon: <RiNextjsFill size={60} /> },
  //       { name: 'Blazor', icon: <SiBlazor size={60} className="text-[#592C8C]" /> },
  //       { name: 'Bootstrap', icon: <FaBootstrap size={60} className="text-[#8812FC]" /> },
  //       { name: 'Jquery', icon: <DiJqueryLogo size={60} className="text-[#0769AD]" /> },
  //       { name: 'Tailwind', icon: <SiTailwindcss size={60} className="text-cyan-400" /> },
  //       { name: 'DaisyUI', icon: <SiDaisyui size={60} className="text-[#FFCD2D]" /> },
  //     ],
  //   },
  //   {
  //     category: 'Back-End',
  //     content: [
  //       { name: 'Laravel', icon: <FaLaravel size={60} className="text-red-400" /> },
  //       { name: 'NodeJs', icon: <FaNode size={60} className="text-[#2D692C]" /> },
  //       { name: 'Django', icon: <SiDjango size={60} className="text-[#0C4B33]" /> },
  //       { name: 'Flask', icon: <SiFlask size={60} className="text-[#7FBFDC]" /> },
  //       { name: 'ASP.NET', icon: <SiDotnet size={60} className="text-[#7FBFDC]" /> },
  //       { name: 'Java Spring', icon: <SiSpring size={60} className="text-[#5BB230]" /> },
  //       { name: 'NextJs', icon: <RiNextjsFill size={60} /> },
  //       { name: 'TypeScript', icon: <SiTypescript size={60} className="text-[#3178C6]" /> },
  //       { name: 'NestJS', icon: <SiNestjs size={60} className="text-[#EA2856]" /> },
  //     ],
  //   },
  // ];

  const technologies = [
    {
      category: 'Front-End',
      content: [
        { name: 'React', icon: <FaReact size={60} className="text-[#3998B6]" /> },
        { name: 'Vue', icon: <FaVuejs size={60} className="text-[#33A06F]" /> },
        { name: 'Angular', icon: <FaAngular size={60} className="text-[#DD1B16]" /> },
        { name: 'NextJs', icon: <RiNextjsFill size={60} /> },
        { name: 'Blazor', icon: <SiBlazor size={60} className="text-[#592C8C]" /> },
        { name: 'Bootstrap', icon: <FaBootstrap size={60} className="text-[#8812FC]" /> },
        { name: 'Jquery', icon: <DiJqueryLogo size={60} className="text-[#0769AD]" /> },
        { name: 'Tailwind', icon: <SiTailwindcss size={60} className="text-cyan-400" /> },
        { name: 'DaisyUI', icon: <SiDaisyui size={60} className="text-[#FFCD2D]" /> },
      ],
    },
    {
      category: 'Back-End',
      content: [
        { name: 'Laravel', icon: <FaLaravel size={60} className="text-red-400" /> },
        { name: 'NodeJs', icon: <FaNode size={60} className="text-[#2D692C]" /> },
        { name: 'Django', icon: <SiDjango size={60} className="text-[#0C4B33]" /> },
        { name: 'Flask', icon: <SiFlask size={60} className="text-[#7FBFDC]" /> },
        { name: 'ASP.NET', icon: <SiDotnet size={60} className="text-[#7FBFDC]" /> },
        { name: 'Java Spring', icon: <SiSpring size={60} className="text-[#5BB230]" /> },
        { name: 'NextJs', icon: <RiNextjsFill size={60} /> },
        { name: 'TypeScript', icon: <SiTypescript size={60} className="text-[#3178C6]" /> },
        { name: 'NestJS', icon: <SiNestjs size={60} className="text-[#EA2856]" /> },
      ],
    },
    

    {
      category: 'Mobile',
      content: [
        { name: 'Flutter', icon: <FaFlutter size={60} className="text-[#5CC4F0]" /> },
        { name: 'React Native', icon: <FaReact size={60} className="text-[#5CC4F0]" /> },
        { name: 'Android Studio', icon: <FaAndroid size={60} className="text-[#50B054]" /> },
      ],
    },

    {
      category: 'Database',
      content: [
        { name: 'PostgreSQL', icon: <SiPostgresql size={60} className="text-[#31648C]" /> },
        { name: 'MySQL', icon: <SiMysql size={60} className="text-[#42759C]" /> },
        { name: 'MongoDB', icon: <SiMongodb size={60} className="text-[#69A746]" /> },
        { name: 'MS-SQL', icon: <DiMsqlServer size={60} className="text-red-400" /> },
        { name: 'Oracle', icon: <SiOracle size={60} className="text-red-400" /> },
        { name: 'MariaDB', icon: <SiMariadb size={60} className="text-[#C0765A]" /> },
        { name: 'Redis', icon: <SiRedis size={60} className="text-red-400" /> },
        { name: 'Neo4J', icon: <SiNeo4J size={60} className="text-green-300" /> },
        { name: 'Cockroach DB', icon: <SiCockroachlabs size={60} className="text-[#6933FF]" /> },
      ],
    },
    {
      category: 'Data Scraping & AI',
      content: [
        { name: 'Selenium', icon: <SiSelenium size={60} className="text-[#01AE00]" /> },
        { name: 'Puppeteer', icon: <SiPuppeteer size={60} className="text-[#5CC4F0]" /> },
        { name: 'Numpy', icon: <SiNumpy size={60} className="text-[#4D77CF]" /> },
      ],
    },
    {
      category: 'Communication',
      content: [
        { name: 'Firebase', icon: <IoLogoFirebase size={60} className="text-[#DD2C00]" /> },
        { name: 'WebSocket', icon: <img src="/webSocket.png" className="w-14 h-14" alt="WebSocket" /> },
        { name: 'SignalR', icon: <img src="/signalIR.png" className="w-14 h-14" alt="SignalR" /> },
        { name: 'Web RTK', icon: <SiRedux size={60} className="text-[#7B5EA7]" /> },
        { name: 'MQTT', icon: <SiMqtt size={60} className="text-[#881E4F]" /> },
        { name: 'SIP', icon: <FaShip size={60} className="text-green-400" /> },
      ],
    },
    {
      category: 'ORMS',
      content: [
        { name: 'Prisma', icon: <SiPrisma size={60} className="text-[#31648C]" /> },
        { name: 'Knex', icon: <SiKnexdotjs size={60} className="text-[#FF8144]" /> },
        { name: 'SQLAlchemy', icon: <SiSqlalchemy size={60} className="text-[#778877]" /> },
        { name: 'DJango ORM', icon: <SiDjango size={60} className="text-[#778877]" /> },
        { name: 'Type ORM', icon: <SiTypeorm size={60} className="text-[#778877]" /> },
        {
          name: 'PyMongo',
          icon: (
            <div className="flex gap-2">
              <SiMongodb size={40} className="text-[#47A248]" />
              <SiPython size={40} className="text-[#3776AB]" />
            </div>
          ),
        },
      ],
    },
    
    {
      category: 'Payment Gateway',
      content: [
        { name: 'SSLCommerz', icon: <img src="/ssl.png" className="w-14 h-14" alt="SSLCommerz" /> },
        { name: 'ShurjoPay', icon: <img src="/shurjoPay.png" className="w-14 h-14" alt="ShurjoPay" /> },
        { name: 'AmarPay', icon: <img src="/aamarpay_logo.png" className="w-14 h-14" alt="AmarPay" /> },
      ],
    },
  ];

  const [selectedStack, setSelectedStack] = useState('ALL');

  const handleStack = (stackName) => setSelectedStack(stackName);

  const filteredTechnologies =
  selectedStack === 'ALL'
    ? technologies.slice(0, 5).flatMap((tech) => tech.content) // First 4 technologies' content
    : technologies.find((tech) => tech.category === selectedStack)?.content || [];
  return (
    <div className="py-5 pb-10  ">
      <h1 className="text-4xl font-bold text-center">
        <span className="text-[#1A66A1]">Our</span>{' '}
        <span className="text-[#EB6243]">Tech Stack</span>
      </h1>

      <div className="flex justify-center py-3">
        <p className="text-lg text-center ">
          We use secure, high-performance, and scalable technologies
        </p>
      </div>

      <div className="flex justify-center px-3 md:px-0">
        <div className="flex flex-wrap justify-center gap-5">
          {stacks.map((s, i) => (
            <Link
              onClick={() => handleStack(s)}
              className={`text-base md:text-xl border border-gray-300 rounded-2xl px-4 py-2 transition font-semibold ${
                selectedStack === s ? 'text-[#EB6243]' : ''
              }`}
              key={i}
            >
              {s}
            </Link>
          ))}
        </div>
      </div>
      


      <div className=" mt-10 ">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 space-y-5 text-center">
          {filteredTechnologies.map((tech, i) => (
            <div key={i} className="flex  flex-col items-center px-0 space-y-3">
              {tech.icon}
              <p className="font-bold">{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurTechStack;
