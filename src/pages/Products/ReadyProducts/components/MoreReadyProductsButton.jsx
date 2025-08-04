import React from 'react';
import { Link, useNavigate } from 'react-router';

const MoreReadyProductsButton = () => {
    const navigate = useNavigate();
    const handleMore =()=>{
        navigate('/readyProducts');
        // window.scrollTo({
        //     top: 0,
        //     behavior: 'smooth'
        // })
    }
    return (
        <div className='text-center my-6 '>
        <Link onClick={handleMore}  className='text-lg rounded-2xl  bg-[#EB6243] text-white px-4 py-2'>More Ready Products
        </Link>
    </div>
    );
};

export default MoreReadyProductsButton;