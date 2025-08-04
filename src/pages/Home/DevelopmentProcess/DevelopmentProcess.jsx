import React from 'react';
import one from './Images/1.png'
import two from './Images/2.png'
import three from './Images/3.png'
import four from './Images/4.png'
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
                <h1 className='text-4xl font-bold text-[#513AF1]'>Software Development <span className='text-[#EB6243]'>Process</span></h1>
                <p className='md:w-1/2 py-3 px-4 text-lg md:mx-auto'>Our software development process empowers teams to build projects from the ground up with streamlined efficiency, crystal-clear communication, and pinpoint accuracy</p>
                </div>

                <div className='w-[90%] mx-auto grid grid-cols-2 md:grid-cols-4 md:gap-8'>

                    {
                        process.map((p,i)=>( 
                        <div className='flex flex-col items-center' key={i}>
                            <img className='h-20 w-20 ' src={p.image} alt={p.title} />
                            <h2 className='text-lg text-center md:text-2xl font-bold'>{p.title}</h2>
                            <p className='text-base text-center py-1'>{p.description}</p>
                         </div>))
                    }

                </div>
                
        </div>
    );
};

export default DevelopmentProcess;