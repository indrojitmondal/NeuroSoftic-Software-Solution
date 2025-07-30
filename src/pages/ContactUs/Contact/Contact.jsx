import React, { useEffect, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import coim from './BrancheImages/coim.png'
import chan from './BrancheImages/chan.png'
import haid from './BrancheImages/hyderabad1.png'
import goa from './BrancheImages/goa.png'
import kochia from './BrancheImages/kochia.png'
import mum from './BrancheImages/mum.png'
import locationImage from './BrancheImages/locationIcon.png'
import { Link } from 'react-router';

const Contact = () => {
    

    const branches = [
        {
            name: 'Paltan Office',
            image: coim,
            address:'19/2 (Lift -18), East Tower , China Town, Noya Palton, Dhaka-1000',

            phone: '+8801835007385',

      
            location: {
                name: '19/2 (Lift -18),  East Tower ',
                details: 'China Town, Noya Palton, Dhaka-1000',
            },
            googleMapLocation:
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.3265817380375!2d90.41273337516313!3d23.73573077868039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85eff2a80b3%3A0xc3e4c1c63ff6150c!2sPaltan%20China%20Town!5e0!3m2!1sen!2sbd!4v1753809787016!5m2!1sen!2sbd',
        },
        {
            name: 'Mirpur Office',
            image: chan,
            phone: '+8801996105020 ',
            address:'House N-6, Section-6, Block-C, Avenue-4 , Mirpur-06, Dhaka-126',
            location: {
                name: 'House N-6, Section-6, Block-C, Avenue-4',
                details: 'Mirpur-06, Dhaka-126',
            },
            googleMapLocation:
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.2355831319596!2d90.3629773751644!3d23.774623878653873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0afffb23375%3A0x9274d47fa5108adb!2s126%2C%2006%20Mirpur%20Rd%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1753810274920!5m2!1sen!2sbd',
        }
    ];

    const [location, setLocation]=useState('https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.3265817380375!2d90.41273337516313!3d23.73573077868039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85eff2a80b3%3A0xc3e4c1c63ff6150c!2sPaltan%20China%20Town!5e0!3m2!1sen!2sbd!4v1753809787016!5m2!1sen!2sbd')
    
    const [locationTitle, setLocationTitle]=useState('19/2 (Lift -18),  East Tower')
    const [locationDetails, setLocationDetails] = useState('China Town, Noya Palton, Dhaka-1000');



    const [selectedBranch, setSelectedBranch] = useState('Paltan Office');
    const handleBranch = (branch) => {
        setSelectedBranch(branch.name);
        setLocation(branch.googleMapLocation);
        setLocationTitle(branch.location.name);
        setLocationDetails(branch.location.details);
    }
    return (
        <div className='w-[90%] border border-gray-200 rounded-2xl p-5  mt-10 mx-auto'>

<h1 className="font-bold text-center  text-p2 mt-1 md:text-2xl">Business Development Office</h1>
                
            <div className='flex  my-4 justify-center'>
                <div className=' flex flex-col-reverse md:flex-row gap-12'>

                    {
                        branches.map((branch, index) => (
                            <Link onClick={() => handleBranch(branch)} key={index} className={`flex flex-col px-4 py-3 items-center ${selectedBranch == branch.name ? 'border border-[#B0DD1D] rounded-2xl  bg-[#b0dd1d1a] ' : ''}`}>
                                <img className='w-[116px] h-[104px]' src={branch.image} alt="coim" />
                                <p className='text-xl font-medium'>
                                    {branch.name}
                                </p>
                                <p>{branch.address}</p>
                                <p>Phone: {branch.phone}</p>
                            </Link>
                        ))
                    }




                </div>
            </div>
            <div className=' mt-7  px-4  '>

                

                <div className='md:relative'>
                    {/* Google Map */}
                    <div className="w-full h-72 sm:h-96 md:h-[700px] px-3">
                        <iframe
                            src={location}
                            className="w-full h-full rounded-xl border-none shadow-lg"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Apartment Location Map"
                        ></iframe>
                    </div>

                    <div className='flex md:absolute bottom-5 left-5 md:w-[680px] p-7 rounded-3xl bg-white text-black gap-7 items-center'>
                        <img src={locationImage} alt="location" />
                        <p className='text-lg font-normal'> <span className='font-[600]'>{locationTitle} </span>, {locationDetails} </p>
                    </div>
                </div>





            </div>





        </div>
    );
};

export default Contact;