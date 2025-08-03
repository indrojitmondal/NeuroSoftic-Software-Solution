import React from 'react';
import one from './Images/1.webp'
import two from './Images/2.webp'
import three from './Images/3.webp'
import four from './Images/4.webp'
import bg from './Images/bg.jpg'
const DevelopmentProcess = () => {
    const process=[
        {
            image: one,
            title: 'Requirements Analysis',
            description: 'Analyze business and competitors and user reviews.',
            
        },
        {
            image: two,
            title: 'Contract Signing',
            description: 'Contract signing with stakeholders to develop the product.'

        },
        {
            image: three,
            title: 'Development',
            description: 'Designing, hypothesis testing, frontend and backend development'
        },
        {
            image: four,
            title: 'Project Accomplished',
            description: 'Deploying the finished products, Maintenance and updates.'

        }
    ]
    return (
        <div 
        style={{
            backgroundImage: `url(${bg})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover'
        }} 
         className=' py-10 '>
              
               <div className='text-center'>
                <h1 className='text-4xl text-[#513AF1]'>Software Development <span className='text-[#EB6243]'>Process</span></h1>
                <p className='md:w-1/2 py-3 px-4 text-lg md:mx-auto'>Our software development process empowers teams to build projects from the ground up with streamlined efficiency, crystal-clear communication, and pinpoint accuracy</p>
                </div>

                <div className='w-[90%] mx-auto grid grid-cols-2 md:grid-cols-4'>

                    {
                        process.map((p,i)=>( 
                        <div className='flex flex-col items-center' key={i}>
                            <img src={p.image} alt={p.title} />
                            <h2 className='text-xl md:text-2xl font-bold'>{p.title}</h2>
                            <p className='md:text-lg text-center py-3'>{p.description}</p>
                         </div>))
                    }

                </div>
                
        </div>
    );
};

export default DevelopmentProcess;