import React from 'react';
import Hero from './Hero/Hero';
import AboutUs from './AboutUs/AboutUs';
import WhatWeDo from './WhatWeDo/WhatWeDo';
import OurTechStack from './OurTechStack/OurTechStack';
import MissionVission from './MissionVission/MissionVission';
import { Helmet} from 'react-helmet-async';
import Services from '../Services/Services';
const Home = () => {
    return (
        <div> 

            <Helmet>
                <title>Neurosoftic Software Solution</title>
            </Helmet>
             
              <Hero></Hero>
               <MissionVission></MissionVission>
              <AboutUs></AboutUs>
              <Services></Services>
        </div>
    );
};

export default Home;