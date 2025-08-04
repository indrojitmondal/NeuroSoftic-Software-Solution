import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine';
import AllProducts from './AllProducts/AllProducts';
import { Helmet } from 'react-helmet-async';
import ReadyProducts from './ReadyProducts/ReadyProducts';

const Products = () => {
  return (
    <div>

      <Helmet>
        <title>Products – Neurosoftic Software Solution</title>
      </Helmet>

      <HeadLine heading={'SAAS Products'}
        subHeading={'Discover our collection of innovative and user-friendly products designed to simplify your life and empower your business.'}
      ></HeadLine>
     <AllProducts></AllProducts> 
     <HeadLine heading={'Ready Products'}></HeadLine>
      
      <ReadyProducts></ReadyProducts>


    </div>
  );
};

export default Products;