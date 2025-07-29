import React, { useEffect, useState } from 'react';


import mobileImage from './Images/mobile.png'
import emailImage from './Images/mail.png'
import locationImage from './Images/location.png'





const CorporateOffice = () => {
  
    return (
        <div>

            <section id="contact" className="mt-10 w-11/12 lg:w-10/12 mx-auto">
                <h1 className="font-bold text-center  text-p2 mt-1 md:text-3xl">Corporate Office</h1>
                <p className='mt-2'>Capital Super Market, Shop# 35, (1st Floor), 104, Green Road, Boro Bazar, West side of Ananda-Chondo Cinema Hall/ Lazz Pharma, Dhaka 1215</p>
                <h1 className=" text-center text-3xl md:text-3xl py-3">
                    Let's Start A New Project
                </h1>
                {/* formContainer */}
                <div className="mt-10 up-conatainer grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="contact-description flex flex-col gap-8">
                        <div className="flex gap-4">
                            <img src={mobileImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-xl">Give us a call</h3>
                                <p>
                                
                                    +8801865613084
                                </p>
                               


                            </div>
                        </div>

                        <div className="flex gap-4">
                            <img src={emailImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-xl">Send us an email</h3>
                                <p>neurosoftic@gmail.com<br /></p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <img src={locationImage} className="w-12 h-14 hover:text-primary" alt="" />
                            <div>
                                <h3 className="text-xl">Location</h3>
                                <p>
                                    Farmgate, Dhaka <br />
                                    Capital Super Market, Shop# 35, (1st Floor), 104, Green Road, Boro Bazar, West side of Ananda-Chondo Cinema Hall/ Lazz Pharma, Dhaka 1215
                                </p>
                            </div>
                        </div>

                        
                    </div>

                    
                    <form  className=" flex flex-col gap-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="form-control">
                                <input
                                    required
                                    className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                                    type="text"
                                    name="name"
                                    
                                    placeholder="Your Name"
                                />
                            </div>
                            <div className="form-control">
                                <input
                                    required
                                    className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                                    type="email"
                                    name="email"
                                
                                    
                                    placeholder="Your Email"
                                />
                            </div>
                            <div className="form-control">
                                <input
                                    className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                                    type="tel"
                                    name="phone"
                                   
                                    placeholder="Your Phone"
                                />
                            </div>
                            <div className="form-control">
                                <input
                                    className="block w-full h-16 border border-p3 outline-none p-4 text-black"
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
                                className="border w-full border-p3 outline-none p-4 text-black"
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