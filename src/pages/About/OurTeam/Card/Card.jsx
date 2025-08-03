import React from 'react';
import { FaLinkedin } from 'react-icons/fa6';
import { Link } from 'react-router';

const Card = ({employee}) => {
    return (
        <div className='bg-[#458FCD] border border-[#458FCD] transform transition-transform duration-300  hover:scale-105 rounded-xl'>
        <img className='h-[300px]  w-full  rounded-t-xl' src={employee.Image} alt="Indrojit" />
        <div className='p-4 text-white flex   justify-between '>
          <div>
          <div className='flex justify-between items-center '>
          <h1 className='text-lg font-bold'>{employee.name}</h1> 
          
          </div>
         <p>{employee.position}</p>
       
         <div>
            {
                employee.stack?.map((s,i)=>( <span key={i}> {s} {employee.stack.length-1!=i ? '|': '' }  
                </span>) )
            }
         </div>
          </div>
          <div>
          <Link target='_blank' to={employee.linkedInLink}>
           <FaLinkedin size={20}></FaLinkedin>
          </Link>
          </div>
          
        </div>
        
   </div>
    );
};

export default Card;