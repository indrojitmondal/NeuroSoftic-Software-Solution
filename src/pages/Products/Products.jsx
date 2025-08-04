import React, { useEffect } from 'react';
import HeadLine from '../../components/HeadLine/HeadLine';
import AllProducts from './AllProducts/AllProducts';
import { Helmet } from 'react-helmet-async';
import ReadyProducts from './ReadyProducts/ReadyProducts';
import { useLocation } from 'react-router';

const Products = () => {
 const location = useLocation();

  // useEffect(()=>{

  //   const x =()=>{
  //     window.scrollTo({
  //       top: 0,
  //       behavior: 'smooth'
  //     })
  //     x();
  //   }

  // },[location.pathname])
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