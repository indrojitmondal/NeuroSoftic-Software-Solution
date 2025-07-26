import React from 'react';
import erpImage from './erp.jpeg'
import { Link } from 'react-router';
const AllProducts = () => {
    const products=[
        {
           title: 'Enterprise Resource Planning (ERP)',
           image: erpImage,
           link: 'https://fleek.com.bd/fleek-erp'

        },
        
    ]
    return (
        <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                products.map((index, product)=>(
                    <div>
                          <img src={product.image} alt={product.title} />
                          <Link to={product.link} target='_blank'>
                          <h1>{product.title}</h1>
                          </Link>
                     </div>

                ))
            }
        </div>
    );
};

export default AllProducts;