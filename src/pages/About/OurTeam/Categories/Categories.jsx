import React, { useState } from 'react';
import indrojitImage from './indrojit2.jpg'
import iqbalImage from './mih_photo.jpg'
import akonImage from './akon.png'
import mamunImage from './mamun.jpg'
import { FaLinkedin } from 'react-icons/fa6';
import { Link } from 'react-router';
import Card from '../Card/Card';
const Categories = () => {


    const sections = [
        'ALL',
        'Management',
        'Software Engineer',
        'Designer',
        'SQA',
        'HR & Admin',
        'Consultant'
    ]


    const allMembers =
        [
            {
                
                name: 'Md. Iqbal Hossain',
                category: 'Management',
                position: 'Senior Software Engineer (CTO)',
                Image: iqbalImage,
                stack: ['MERN', 'Python', 'ASP.NET'],
                linkedInLink: 'https://www.linkedin.com/in/mih26/'

            },
            {
      
                name: 'Hasib Akon',
                category: 'Management',
                position: 'Manager,  Business Development',
                Image: akonImage,

                linkedInLink: ''

            }
            ,
            {
                
                name: 'Indrojit Mondal',
                category: 'Software Engineer',
                position: 'Software Engineer (Full Stack)',
                Image: indrojitImage,
                stack: ['MERN', 'NEXTJS', 'TypeScript'],
                linkedInLink: 'https://www.linkedin.com/in/indrojit-mondal/'

            },
            {
                
                name: 'Mamun Hossen',
                category: 'Software Engineer',
                position: 'Software Engineer (Full Stack)',
                Image: mamunImage,
                stack: ['PHP', 'Laravel', 'VueJS'],
                linkedInLink: ''

            }



        ]
    const [selectedTeam, setSelectedTeam] = useState('ALL');
    const [members, setMembers] = useState(allMembers);

    const handleTeam = (category) => {
        setSelectedTeam(category);
        if(category.includes('ALL')){
            setMembers(allMembers);
        }
        else{
            const x= allMembers.filter( (m)=>(m.category ==category));
          
           console.log(category, x);
            setMembers(x);
        }
    }
    return (
        <>

            {/* Buttons */}
            <div className='flex justify-center mt-5'>
                <div className='flex flex-wrap gap-2 justify-center max-w-full'>
                    {
                        sections.map((category, index) => (
                            <Link onClick={() => handleTeam(category)} key={index} className={`bg-[#458FCD] text-white uppercase px-4 py-2 rounded-md text-sm md:text-base ${selectedTeam === category ? 'bg-[#EB6243]' : 'bg-[#458FCD]'}`}>
                                {category}
                            </Link>

                        ))
                    }


                </div>
            </div>
            <div className='grid grid-cols-1 mt-14 gap-8 md:grid-cols-4'>


                {
                    members?.map((team, i) => (<Card key={i} employee={team} ></Card>))
                }

            </div>
        </>
    );
};

export default Categories;