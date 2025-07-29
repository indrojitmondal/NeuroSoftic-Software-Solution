import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import CustomMobileApp from './CustomMobileApp/CustomMobileApp';
import AndroidAppDev from './AndroidAppDev/AndroidAppDev';
import MobileInnovation from './MobileInnovation/MobileInnovation';
import IdeaToApp from './IdeaToApp/IdeaToApp';
import MobileAppTechStack from './MobileAppTechStack/MobileAppTechStack';

const MobileApp = () => {
    return (
        <div>
            <CategoryHeadline heading={'Mobile App Development'}></CategoryHeadline>
            <CustomMobileApp></CustomMobileApp>
            <AndroidAppDev></AndroidAppDev>
            <MobileInnovation></MobileInnovation>
            <IdeaToApp></IdeaToApp> 
            <MobileAppTechStack></MobileAppTechStack>
        </div>
    );
};

export default MobileApp;