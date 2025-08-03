import React from 'react';
import ReadyHeadLine from '../ReadyHeadLine';
import one from './Images/1.png'
import two from './Images/2.png'
import three from './Images/3.png'
import four from './Images/4.png'
import five from './Images/5.png'
import { Link } from 'react-router';
import { FaLocationArrow } from 'react-icons/fa';
const products = [
    {
        title: 'Modern News & Magazine Portal',
        description: 'A responsive and content-rich news website template ideal for online newspapers and media platforms.',
        image: one,
        link: 'https://news1.creativedesign.com.bd/',
    },
    {
        title: 'Bold News & Media Website Template',
        description: 'An eye-catching and structured news portal layout designed for delivering articles,and multimedia content.',
        link: 'https://news2.creativedesign.com.bd/',
        image: two 
    },
    {
       title: 'Clean & Classic News Portal',
       description: 'A minimalist, fast-loading template ideal for newspapers, magazines, and media content.',
       link: 'https://news3.creativedesign.com.bd/',
       image: three 
    },
    {
        title: 'Professional News & Blog Template',
        description: 'Sleek, modern design perfect for news, blogs, and editorial websites with rich content.',
        link: 'https://news4.creativedesign.com.bd/',
        image: four 
    },
    {
        title: 'Dynamic News & Magazine Layout',
        description: 'Vibrant and organized template designed for diverse news categories and multimedia storytelling.',
        link: 'https://news5.creativedesign.com.bd/',
        image: five
    }
    
]
const NewsPaper = () => {
    return (
        <div>
            <ReadyHeadLine heading={'NewsPaper'}></ReadyHeadLine>

            <div className='w-[90%] mx-auto mt-4'>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products?.map((service, index) => (
                        <div
                            key={index}
                            className="relative group bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
                        >
                            {/* Image with aspect ratio */}
                            <div className="relative hover:text-[#FFC107] block w-full aspect-[4/3] overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
                            </div>

                            <div className="p-5 flex flex-col items-center text-center">
                                <div>
                                    <Link to={service.link}



                                        className="text-xl flex items-center  hover:underline text-[#2F88A7] font-semibold hover:text-[#EB6243] "
                                    >
                                        {service.title}
                                    </Link>

                                    <p className='py-2 text-center'>{service?.description}</p>

                                    <Link
                                        to={service.link}

                                        className="inline-flex gap-4 items-center bg-[#2F88A7] text-white px-4 py-1 rounded-full hover:bg-[#EB6243] transition"
                                    >
                                        Visit Now
                                        <FaLocationArrow />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default NewsPaper;