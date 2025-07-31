import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import CRMSection from './CRMSection';
import CRMFeaturesDetails from './CRMFeaturesDetails';

const CRM = () => {
    return (
        <div>
             <CRMSection></CRMSection> 
             <CRMFeaturesDetails></CRMFeaturesDetails>
        </div>
    );
};

export default CRM;