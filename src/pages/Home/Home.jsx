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
import HeroSlider from './Hero/HeroSlider';
import Products from './Products/Products';
import Projects from '../Projects/Projects';
const Home = () => {
    return (
        <div> 

            <Helmet>
                <title>Neurosoftic Software Solution</title>
            </Helmet>
             
              {/* <Hero></Hero> */}
              <HeroSlider></HeroSlider>
               <MissionVission></MissionVission>
              <AboutUs></AboutUs>
            
              <ServicesCategory></ServicesCategory>
              <DevelopmentProcess></DevelopmentProcess> 
              <Products></Products>
              <OurTechStack></OurTechStack>
              <Projects></Projects>
              <OurClients></OurClients>
              <CustomerFeedback></CustomerFeedback> 
             
        </div>
    );
};

export default Home;