import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import BusinessAutomation from './BusinessAutomation';
import ITDigitalTransformation from './ITDigitalTransformation';
import ITUnlockPower from './ITUnlockPower';

const ITConsultation = () => {
    return (
        <div>
             <CategoryHeadline heading={'IT Consultation'}></CategoryHeadline>
             <BusinessAutomation>

             </BusinessAutomation>
             <ITDigitalTransformation></ITDigitalTransformation>
             <ITUnlockPower></ITUnlockPower>
         </div>
    );
};

export default ITConsultation;