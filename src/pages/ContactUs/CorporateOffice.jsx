import React, { useEffect, useState } from 'react';
import { CgProfile } from "react-icons/cg";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdOutlineSubtitles } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import mobileImage from './Images/mobile.png'
import emailImage from './Images/mail.png'
import locationImage from './Images/location.png'





const CorporateOffice = () => {
  
    return (
        <div>

            <section id="contact" className="mt-10 w-11/12 lg:w-10/12 mx-auto">
                 <h1 className=" text-center text-3xl md:text-3xl py-3">
                    Let's Start A New Project
                </h1>
                {/* formContainer */}
                <div className="mt-10 up-conatainer grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className=" flex flex-col gap-10">
                        <div className="flex gap-4">
                            <img src={mobileImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-3xl">Give us a call</h3>
                                <p className='font-bold text-[#4791AC]'>
                                
                                    +8801865613084
                                </p>
                               


                            </div>
                        </div>

                        <div className="flex gap-4">
                            <img src={emailImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-3xl">Send us an email</h3>
                                <p className='font-bold text-[#4791AC]'>neurosoftic@gmail.com<br /></p>
                                
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <img src={locationImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-3xl">Location</h3>
                                <p>
                                    <span className='text-[#4791AC] font-bold'>Farmgate, Dhaka</span> <br />
                                    Capital Super Market, Shop# 35, (1st Floor), 104, Green Road, Boro Bazar, West side of Ananda-Chondo Cinema Hall/ Lazz Pharma, Dhaka 1215
                                </p>
                            </div>
                        </div>

                        
                    </div>

                    
                    <form  className=" flex text-[#4791AC] flex-col gap-5">
                        <div className=" space-y-4">
                            <div className="form-control flex">
                               
                               
                               <CgProfile  className='border text-[#4791AC] px-2  h-16' size={40}  />
                                <input
                                    required
                                    className="block w-full text-black h-16 border border-l-0   border-[#4791AC] outline-none p-4 "
                                    type="text"
                                    name="name"
                                   
                                    
                                    placeholder="Your Name"
                                />
                              
                             
                                
                            </div>
                            <div className="form-control flex">
                            <MdOutlineMailOutline className='border text-[#4791AC] px-2  h-16' size={40}  />
                                
                                <input
                                    required
                                    className="block w-full h-16 border border-l-0 border-[#4791AC] outline-none p-4 text-black"
                                    type="email"
                                    name="email"
                                
                                    
                                    placeholder="Your Email"
                                />
                            </div>
                            <div className="form-control flex">
                            
                            <FaPhoneAlt className='border text-[#4791AC] px-2  h-16' size={40}  />
                             
                                <input
                                    className="block w-full h-16 border-l-0 border border-[#4791AC] outline-none p-4 text-black"
                                    type="tel"
                                    name="phone"
                                   
                                    placeholder="Your Phone"
                                />
                            </div>
                            <div className="form-control flex">
                            <MdOutlineSubtitles className='border text-[#4791AC] px-2  h-16' size={40}  />
                             
                                <input
                                    className="block w-full h-16 border border-l-0 border-[#4791AC] outline-none p-4 text-black"
                                    type="text"
                                    name="company"
                                 
                                    placeholder="Your Subject"
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <textarea
                                required
                                name="message"
                            
                                cols="30"
                                rows="5"
                                className="border w-full border-[#4791AC] outline-none p-4 text-black"
                                placeholder="Start Writing Message here"
                            ></textarea>
                        </div>

                        <div className="form-control">
                            <button
                                className="block w-2/4 h-14 md:h-16 border   bg-[#4791AC] hover:text-black hover:bg-white text-white outline-none p-2 md:text-xl"
                                type="submit"
                            >
                                SUBMIT NOW
                            </button>
                        </div>

                       
                    </form>
                </div>

                


            </section>



        </div>
    );
};

export default CorporateOffice;