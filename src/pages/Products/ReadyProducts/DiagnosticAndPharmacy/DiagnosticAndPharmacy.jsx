import React from 'react';
import ReadyHeadLine from '../ReadyHeadLine';
import CredentialsTable from '../components/CredentialsTable';
import { FaLocationArrow } from 'react-icons/fa';
import { Link } from 'react-router';
import one from './Images/one.png'
import two from './Images/two.png'
const products=[
    {
        title: 'Diagnostic Lab Management System',
        description: 'A comprehensive system for managing lab tests, patient reports, billing, and appointments efficiently.',
        image: one,
        link: 'https://lab.creativedesign.com.bd/'
    },
    {
        title: 'Pharmacy Management System',
        description: 'A user-friendly platform to manage medicine inventory, sales, prescriptions, and customer records seamlessly.',
        image: two,
        link: 'https://demopharma.ayaantec.com/login'
    }

]
const DiagnosticAndPharmacy = () => {
    const credentials = [
        { username: "info@creativedesign.com.bd", pass: "12345678", role: "For Diagnostic" },
        { username: "admin@ayaantec.com", pass: "123456", role: "For Pharmacy" },
     
      ];
    return (
        <div>
             <ReadyHeadLine heading={'Diagnostic And Pharmacy Software'} ></ReadyHeadLine>
       
             <div className='w-[90%] mt-4 mx-auto'>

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


                    <CredentialsTable credentials={credentials}></CredentialsTable>

                </div>

            </div>
        </div>
    );
};

export default DiagnosticAndPharmacy;