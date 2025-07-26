import React from 'react';
import image from './Images/company.jpg'
const Banner = () => {
    return (
        <div className=' bg-cover bg-center min-h-screen ' style={{
            backgroundImage: `url(${image})`
        }} >
            
        </div>
    );
};

export default Banner;