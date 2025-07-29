import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine';
import AllProducts from './AllProducts/AllProducts';

const Products = () => {
    return (
        <div>
             <HeadLine heading={'Products'} 
               subHeading={'Discover our collection of innovative and user-friendly products designed to simplify your life and empower your business.'}
             ></HeadLine> 
             <AllProducts></AllProducts>
             

        </div>
    );
};

export default Products;