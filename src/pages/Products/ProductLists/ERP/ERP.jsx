import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import ERPSection from './ERPSection';
import ERPFeaturesDetails from './ERPFeaturesDetails';

const ERP = () => {
    return (
        <div>
             {/* <CategoryHeadline heading={'Enterprise Resource Planning (ERP)'}></CategoryHeadline>
              */}
             <ERPSection></ERPSection>
             <ERPFeaturesDetails></ERPFeaturesDetails>
        </div>
    );
};

export default ERP;