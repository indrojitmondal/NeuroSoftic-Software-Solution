import React from 'react';
import { FaLaravel, FaNode } from 'react-icons/fa6';
import { RiNextjsFill } from 'react-icons/ri';
import {
    SiDotnet,
    SiFlask,
    SiTypescript,
    SiDjango,
    SiNestjs,
    SiFastapi,
    SiGraphql,
    SiPostman,
    SiSwagger,
    SiRedux,
} from 'react-icons/si';

const APITechStack = () => {
    return (
        <div className="py-10 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <h1 className="text-4xl font-bold text-center mb-4">
                <span className="text-[#1A66A1]">Our</span>{' '}
                <span className="text-[#EB6243]">Tech Stack</span>
            </h1>

            <p className="text-lg text-center mb-8">
                We use secure, high-performance, and scalable technologies
            </p>

            <div className="px-6">
                <Card title="API Integration & Development Tools">
                    <TechItem name=".NET Core" icon={<SiDotnet size={60} className="text-[#7FBFDC]" />} />
                    <TechItem name="NestJS" icon={<SiNestjs size={60} className="text-[#EA2856]" />} />
                    <TechItem name="Laravel" icon={<FaLaravel size={60} className="text-red-400" />} />
                    <TechItem name="NodeJs" icon={<FaNode size={60} className="text-[#2D692C]" />} />
                    <TechItem name="Django" icon={<SiDjango size={60} className="text-[#0C4B33]" />} />
                    <TechItem name="Flask" icon={<SiFlask size={60} className="text-gray-700" />} />
                    <TechItem name="TypeScript" icon={<SiTypescript size={60} className="text-[#3178C6]" />}
                    />
                    <TechItem name="FastAPI" icon={<SiFastapi size={60} className="text-[#EA2856]" />}
                    />
                    <TechItem name="GraphQL" icon={<SiGraphql size={60} className="text-[#3178C6]" />}
                    />
                    <TechItem name="Postman" icon={<SiPostman size={60} className="text-[#0C4B33]" />}
                    />

                    <TechItem name="Swagger" icon={<SiSwagger size={60} className="text-[#85EA2D]" />} />
                    <TechItem name="Redux" icon={<SiRedux size={60} className="text-purple-500" />} />

                </Card>
            </div>
        </div>
    );
};

// Reusable Card component
const Card = ({ title, children }) => (
    <div className="bg-white border border-gray-300 shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300">
        <h2 className="text-xl font-semibold text-center mb-6">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-center">
            {children}
        </div>
    </div>
);

// Reusable TechItem component
const TechItem = ({ name, icon }) => (
    <div className="flex border border-gray-300 py-3 rounded-md flex-col items-center gap-2">
        {icon}
        <p className="font-medium text-sm">{name}</p>
    </div>
);

export default APITechStack;
