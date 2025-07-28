import React from 'react';
import HeadLine from '../../components/HeadLine/HeadLine'
import Contact from './Contact/Contact';
const ContactUs = () => {
    return (
        <div>
             <HeadLine heading={'Contact Us'} subHeading={`Feel free to reach out with any questions or project inquiries — we're here to help!`} ></HeadLine>
               <Contact></Contact>
        </div>
    );
};

export default ContactUs;