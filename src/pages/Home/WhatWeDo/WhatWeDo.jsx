import React from 'react';
import leftImage from './left.jpg'
const WhatWeDo = () => {
    return (
        <div className='w-[90%] py-5 mx-auto'>
            <h2 className='text-2xl font-bold text-center'>What We Do</h2>
            <div className='grid grid-cols-1 mt-4 md:grid-cols-2 '>
                {/* left */}
                <div>

                    <img className='' src={leftImage} alt="aboutUs" />

                </div>

                {/* Right */}
                <div>

                    <p className='py-3 px-5'>Neurosoftic Software Solution is a modern software development company delivering smart, scalable, and user-friendly digital solutions. Founded in 2025, we serve clients across industries like education, healthcare, finance, and e-commerce. Our services include web and mobile app development, cloud integration, and enterprise software tailored to each client's needs. With a focus on collaboration, quality, and innovation, our skilled team turns ideas into impactful digital products using agile practices and the latest technologies. Neurosoftik is committed to delivering quality software solutions on time. Our skilled technical team is capable of developing any type of mobile app, service or product based software or web application within a deadline of 1-2 months.</p>
                </div>

            </div>
        </div>
    );
};

export default WhatWeDo;