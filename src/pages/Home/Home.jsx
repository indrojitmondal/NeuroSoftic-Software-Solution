import React from 'react';
import Hero from './Hero/Hero';
import AboutUs from './AboutUs/AboutUs';
import WhatWeDo from './WhatWeDo/WhatWeDo';
import OurTechStack from './OurTechStack/OurTechStack';
import MissionVission from './MissionVission/MissionVission';
import { Helmet} from 'react-helmet-async';
import Services from '../Services/Services';
import ServicesCategory from '../Services/ServicesCategory/ServicesCategory';
import OurClients from './OurClients/OurClients';
import CustomerFeedback from './CustomerFeedback/CustomerFeedback';
import DevelopmentProcess from './DevelopmentProcess/DevelopmentProcess';
const Home = () => {
    return (
        <div> 

            <Helmet>
                <title>Neurosoftic Software Solution</title>
            </Helmet>
             
              <Hero></Hero>
               <MissionVission></MissionVission>
              <AboutUs></AboutUs>
            
              <ServicesCategory></ServicesCategory>
              <DevelopmentProcess></DevelopmentProcess>
              <OurTechStack></OurTechStack>
              <OurClients></OurClients>
              <CustomerFeedback></CustomerFeedback> 
             
        </div>
    );
};

export default Home;