import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine'
import Contact from './Contact/Contact';
import CorporateOffice from './CorporateOffice';
const ContactUs = () => {
    return (
        <div>
            {/* headline */}
            <div className="w-full py-5 px-6 bg-[#C8DBE2]  text-center">
                <div className="max-w-4xl mx-auto space-y-3">
                    <h1 className="text-3xl   font-bold "> <span className='text-[#EB6243]'>Contact Us</span></h1>
                    <p className="text-lg md:text-xl ">
                    Contact Us
Feel free to reach out with any questions or project inquiries — we're here to help!
                    </p>

                </div>
            </div>

            <CorporateOffice></CorporateOffice>
            <Contact></Contact>
        </div>
    );
};

export default ContactUs;