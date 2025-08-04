import React, { useEffect, useState } from "react";

const demoData = [
  {
    category: "E-Commerce Demos",
    demos: [
      "https://ecom1.creativedesign.com.bd",
      "https://ecom2.creativedesign.com.bd",
      "https://ecom3.creativedesign.com.bd",
      "https://ecom4.creativedesign.com.bd",
      "https://ecom5.creativedesign.com.bd",
      "https://ecom6.creativedesign.com.bd",
      "https://ecom7.creativedesign.com.bd",
      "https://ecom8.creativedesign.com.bd",
      "https://ecom9.creativedesign.com.bd",
      "https://ecom10.creativedesign.com.bd",
      "https://ecom11.creativedesign.com.bd",
      "https://ecom12.creativedesign.com.bd",
      "https://ecom13.creativedesign.com.bd",
      "https://ishop-v5.cholobangla.com",
      "https://agri-wealth.bugfinder.app",
      "https://agri-wealth.bugfinder.app/home-02",
      "https://shopo-ecom.vercel.app",
      "https://yoori.spagreen.net",
      "https://amazcart.ischooll.com",
      "https://demo.websolutionus.com/topcommerce",
      "https://angular.pixelstrap.net/fastkart-rest/?theme=paris",
      "https://organis.themeposh.net",
    ],
   
      appDemos: [
      "https://ecom2.creativedesign.com.bd/app.apk",
      "https://ecom3.creativedesign.com.bd/app.apk",
    ],
  },
  {
    category: "Newspaper Demos",
    demos: [
      "https://news4.creativedesign.com.bd",
      "https://news1.creativedesign.com.bd",
      "https://news2.creativedesign.com.bd",
      "https://news3.creativedesign.com.bd",
      "https://news5.creativedesign.com.bd",
    ],
    appDemos: [
      "https://news4.creativedesign.com.bd/app.apk",
      "https://news2.creativedesign.com.bd/app.apk",
    ],
  },
  {
    category: "Courier Website Demos",
    demos: ["https://courier1.creativedesign.com.bd", "https://courier2.creativedesign.com.bd"],
    loginLink: "https://courier1.creativedesign.com.bd/login",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "merchant@creativedesign.com.bd", pass: "12345678", role: "Merchant" },
      { user: "deliveryman@creativedesign.com.bd", pass: "12345678", role: "Rider" },
    ],
  },
  {
    category: "POS Software Demos",
    demos: ["https://pos1.creativedesign.com.bd", "https://pos2.creativedesign.com.bd", "https://pos3.creativedesign.com.bd"],
    appDemo: "https://pos1.creativedesign.com.bd/app.apk",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678", role: "User" }],
  },
  {
    category: "School Management Software",
    demos: ["https://school1.creativedesign.com.bd", "https://school2.creativedesign.com.bd"],
    appDemo: "https://school1.creativedesign.com.bd/app.apk",
    loginLink: "https://school1.creativedesign.com.bd/authentication",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "ST303", pass: "12345678", role: "Student" },
    ],
    extraLinks: [
      {
        label: "Admit Card Download",
        url: "https://school1.creativedesign.com.bd/demo/admit_card",
        admissionId: "125684",
      },
      {
        label: "Result Check",
        url: "https://school2.creativedesign.com.bd/demo/exam_results",
        admissionId: "125684",
      },
      {
        label: "Certificate Download",
        url: "https://school1.creativedesign.com.bd/demo/certificates",
        admissionId: "125684",
      },
    ],
  },
  {
    category: "NGO Website Demos",
    demos: ["https://ngo1.creativedesign.com.bd", "https://ngo2.creativedesign.com.bd"],
  },
  {
    category: "Union Parishad Website Demo",
    demos: ["https://union.creativedesign.com.bd"],
  },
  {
    category: "E-Paper Demos",
    demos: ["https://epaper1.creativedesign.com.bd", "https://epaper2.creativedesign.com.bd"],
  },
  {
    category: "Diagnostic Software Demo",
    demo: "https://lab.creativedesign.com.bd",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "Loan Management Software",
    demo: "https://loan.creativedesign.com.bd",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "ERP and CRM",
    demos: ["https://crm.creativedesign.com.bd", "https://erp.creativedesign.com.bd"],
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "Pharmacy Software Demo",
    adminLogin: "https://demopharma.ayaantec.com/login",
    credentials: [{ user: "admin@ayaantec.com", pass: "123456" }],
  },
  {
    category: "ISP Billing Demo",
    demo: "https://isp.creativedesign.com.bd",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "user@creativedesign.com.bd", pass: "12345678", role: "User" },
    ],
  },
  {
    category: "Course Selling Demo",
    demo: "https://course1.creativedesign.com.bd",
    adminLogin: "https://course1.creativedesign.com.bd/admin",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "user@creativedesign.com.bd", pass: "12345678", role: "User" },
    ],
  },
  {
    category: "Investment Sites Demo",
    demos: ["https://bullion.bugfinder.app", "https://script.viserlab.com/hyporise"],
  },
  {
    category: "Business Listing Demo",
    demo: "https://demo.creativeitem.com/atlas-laravel",
  },
  {
    category: "Classified Site Demo",
    demo: "https://demo.laraclassifier.com",
  },
  {
    category: "Online Bus Ticket Booking Demo",
    demos: ["http://flutter.classicitltd.com", "https://script.viserlab.com/viserbus"],
  },
  {
    category: "Freelancing Marketplace Demo",
    demo: "https://script.viserlab.com/olance",
  },
  {
    category: "Social Media Demo",
    demo: "https://demo.wowonder.com/register",
  },
  {
    category: "Blood Bank Demo",
    demo: "https://script.viserlab.com/bloodlab",
  },
  {
    category: "SMS Gateway Demo",
    demo: "https://script.viserlab.com/smslab/admin",
  },
  {
    category: "SMM Panel Demo",
    demo: "https://script.viserlab.com/smmlab/demo/",
  },
  {
    category: "IT Company Demo",
    demo: "https://it.creativedesign.com.bd",
  },
  {
    category: "Portfolio Demo",
    demo: "https://portfolio.creativedesign.com.bd",
  },
  {
    category: "Ecommerce Website Admin Demo",
    demos: ["https://ecommerce2.creativedesign.com.bd/mypanel", "https://ecommerce3.creativedesign.com.bd/mypanel"],
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
];

import eCommerceImage from '../AllProducts/Images/ecommerce.jpg'
import newspaperImage from '../ReadyProducts/NewsPaper/Images/news.jpg'
import courierImage from '../ReadyProducts/Curier/Images/curier.jpg'
import posImage from '../AllProducts/Images/pos.jpg'
import schoolImage from '../AllProducts/Images/eims.jpg'
import ngoImage from './NGO/Images/ngo.jpg'
import portfolioImage from '../ReadyProducts/PortfolioWebsites/Images/portfolio.jpg'
import erpImage from '../AllProducts/Images/erp.jpg'
import diagImage from '../ReadyProducts/Diagnostic/Images/one.png'
import pharmacyImage from '../ReadyProducts/Pharmacy/Images/one.png'
import { Link, useLocation, useNavigate } from "react-router";
import { FaLocationArrow } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import MoreReadyProductsButton from "./components/MoreReadyProductsButton";
import Demos from "./components/Demos";
import courseImage from '../AllProducts/Images/courseSelling.png'
const productsAll = [
  {
    id: 1,
    title: 'Portfolio, Corporate & Booking Websites',
    image: portfolioImage ,
    link: '/ready-products/portfolio-websites'
  },
  // {
  //   id: 2,
  //   title: 'E-commerce',
  //   image: eCommerceImage,
  //   link: '/ready-products/e-commerce',
  // },
  {
    id: 3,
    title: 'NewsPaper',
    image:  newspaperImage,
    link: '/ready-products/newspaper',
  },
  
  {
    id: 4,
    title: 'Courier Website',
    image:  courierImage,
    link: '/ready-products/courier-websites',
  },
  // {
  //   id: 5,
  //   title: 'POS Software',
  //   image: posImage,
  //   link: '/ready-products/pos-software'

  // },
  // {
  //   id: 6,
  //   title: 'School Management Software',
  //   image: schoolImage,
  //   link: '/ready-products/school-software'

  // },
  {
    id: 7,
    title: 'NGO Websites',
    image: ngoImage ,
    link: '/ready-products/ngo-websites'
  }
  ,
 
  // {
  //   id: 8,
  //   title: 'ERP & CRP Projects',
  //   image: erpImage,
  //   link: '/ready-products/erp-crp'
  // },
  {
    id: 9,
    title: 'Diagnostic  Software',
    image: diagImage,
    link: '/ready-products/diagnostic'
  },
  // {
  //   id: 12,
  //   title: 'Online Course Selling',
  //   image: courseImage,
  //   link: '/ready-products/course-selling'
  // }
  {
    id: 15,
    title: 'Pharmacy Software',
    image: pharmacyImage,
    link: '/ready-products/pharmacy'
    
  }
];
const ReadyProducts = () => {
  const location = useLocation();
  const [more, setMore]=useState(false);
  const [products, setProducts]=useState(productsAll);
  // useEffect(()=>{
  //    const x=()=>{
  //     if(location.pathname.includes('/products')){
  //       setMore(true);
  //       setProducts(productsAll.slice(0,6));
  //     }
  //    }
  //    x();
  // },[])
  const navigate = useNavigate();
  const handleExplore =(link)=>{
   // console.log(link);
      window.scrollTo({
        top: 0,
        behavior: 'auto'
    });
    navigate(link);
    }
    const [all, setAllStatus]=useState(false);
    const handleMore=()=>{
      setProducts(productsAll);
      setAllStatus(true);
    }
  return (
    <div className="w-[90%] mx-auto">
           {/* <h1 className="text-3xl text-center  font-bold "> <span className='text-[#126EAA]'>Our</span>  <span className='text-[#EB6243]'> Ready Products</span></h1> */}

            
           <Demos products={products}></Demos>


           {/* {
            more && <MoreReadyProductsButton></MoreReadyProductsButton>

           } */}

    {/* {
      !all &&
      <div className='text-center my-6 '>
      <Link onClick={()=>handleMore()}  className='text-lg rounded-2xl  bg-[#EB6243] text-white px-4 py-2'>More Ready Products
      </Link>
  </div>
    } */}
          

         

   
    </div>
  );
};

export default ReadyProducts;
