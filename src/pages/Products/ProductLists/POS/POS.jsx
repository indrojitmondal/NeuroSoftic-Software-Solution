import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import POSSection from './POSSection';
import POSFeaturesDetails from './POSFeaturesDetails';

const POS = () => {
    return (
        <div>
              <POSSection></POSSection>
              <POSFeaturesDetails></POSFeaturesDetails>
        </div>
    );
};

export default POS;