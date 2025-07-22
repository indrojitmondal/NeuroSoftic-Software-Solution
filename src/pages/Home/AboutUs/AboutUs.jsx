import React from 'react';
import rightImage from './right.jpg'
const AboutUs = () => {
    return (
        <div className='w-[90%] mx-auto py-5 '>
            <h2 className='text-2xl font-bold text-center'>About US</h2>
            <div className='grid grid-cols-1 mt-4 md:grid-cols-2 '>
                {/* left */}
                <div className="join join-vertical bg-[#009CCE] text-white  px-5">
                    <div className="collapse collapse-arrow join-item mt-4 ">
                        <input type="radio" name="my-accordion-4" defaultChecked />
                        <div className="collapse-title font-semibold">Artificial Intelligence Solutions</div>
                        <div className="collapse-content text-sm">We offer cutting-edge Artificial Intelligence solutions that automate tasks, analyze data, and enhance decision-making—empowering businesses with smarter, faster, and more efficient operations.</div>
                    </div>
                    <div className="collapse collapse-arrow join-item ">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold">Web Scraping & Data Automation Systems</div>
                        <div className="collapse-content text-sm">Our Web Scraping and Data Automation systems extract valuable data from websites and automate repetitive tasks—saving time, reducing errors, and enabling smarter business insights through real-time information.</div>
                    </div>
                    <div className="collapse collapse-arrow join-item ">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold">Doctor Appointment & Medical Scheduling Platforms </div>
                        <div className="collapse-content text-sm">We develop smart Doctor Appointment and Medical Scheduling platforms that streamline booking, manage calendars, send reminders, and enhance patient-doctor communication—making healthcare access more efficient and organized.</div>
                    </div>

                    <div className="collapse collapse-arrow join-item ">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold">Real State Management Software </div>
                        <div className="collapse-content text-sm">Our Real Estate Management Software helps property owners, agents, and firms manage listings, track leads, handle payments, and streamline operations—offering a centralized solution for efficient property management.</div>
                    </div> 

                    
                    <div className="collapse collapse-arrow join-item ">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold">VAT & Tax filling Automation </div>
                        <div className="collapse-content text-sm">We provide VAT and Tax Filing Automation solutions that simplify compliance by auto-calculating, generating reports, and filing returns—saving time, reducing errors, and ensuring regulatory accuracy.</div>
                    </div> 

                    <div className="collapse collapse-arrow join-item ">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold">Accounting & Billing Software</div>
                        <div className="collapse-content text-sm">Our Accounting and Billing Software streamlines financial management with features like invoice generation, expense tracking, and real-time reporting—making business finances accurate, organized, and hassle-free</div>
                    </div> 


                </div>
                {/* Right */}
                <div>

                    <img src={rightImage} alt="aboutUs" />

                </div>
            </div>
        </div>
    );
};

export default AboutUs;