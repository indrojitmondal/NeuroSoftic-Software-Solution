import React from 'react';
import indrojitImage from './indrojit2.jpg'
import iqbalImage from './mih_photo.jpg'
import akonImage from './akon.png'
import mamunImage from './mamun.jpg'
import { FaLinkedin } from 'react-icons/fa6';
import { Link } from 'react-router';
import Card from '../Card/Card';
const All = () => {

    const teams=[
        {
            name: 'Md. Iqbal Hossain',
            position: 'Senior Software Engineer (CTO)',
            Image: iqbalImage,
            stack: ['MERN', 'Python', 'ASP.NET'],
            linkedInLink: 'https://www.linkedin.com/in/mih26/'

        },
        {
            name: 'Hasib Akon',
            position: 'Manager,  Business Development',
            Image: akonImage,
            
            linkedInLink: ''

        }
        ,
        {
            name: 'Indrojit Mondal',
            position: 'Software Engineer (Full Stack)',
            Image: indrojitImage,
            stack: ['MERN', 'NEXTJS', 'TypeScript'],
            linkedInLink: 'https://www.linkedin.com/in/indrojit-mondal/'

        },
        {
            name: 'Mamun Hossen',
            position: 'Software Engineer (Full Stack)',
            Image: mamunImage,
            stack: ['PHP', 'Laravel', 'VueJS'],
            linkedInLink: ''

        }
    ]
    return (
        <div className='grid grid-cols-1 mt-8 gap-8 md:grid-cols-4'>

            {/* <div className='bg-[#458FCD] border transition duration-300 hover:-translate-1 border-white rounded-xl'>
                 <img className='h-fit w-full rounded-t-xl' src={indrojitImage} alt="Indrojit" />
                 <div className='p-4 text-white flex items-center justify-between '>
                   <div>
                   <h1 className='text-lg font-bold'>Indrojit Mondal</h1>
                  <p>Software Engineer</p>
                   </div>
                   <Link to={'#'}>
                    <FaLinkedin size={30}></FaLinkedin>
                   </Link>
                 </div>
                 
            </div> */}
            {
                teams.map((team, i)=>(<Card key={i} employee={team} ></Card> ))
            }
            
        </div>
    );
};

export default All;