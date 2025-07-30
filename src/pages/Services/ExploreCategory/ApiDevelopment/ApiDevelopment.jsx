import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import SeamlessAPI from './One/SeamlessAPI';
import CustomAPIDev from './CustoAPIDev/CustomAPIDev';
import RealTimeAPI from './RealTimeAPI/RealTimeAPI';
import LegacyAPIModernization from './LegacyAPIModernization/LegacyAPIModernization';
import APITechStack from './APITechStack/APITechStack';

const ApiDevelopment = () => {
    return (
        <div>
            <CategoryHeadline heading={'API Integration & Development'}></CategoryHeadline>
            <SeamlessAPI></SeamlessAPI>
            <CustomAPIDev></CustomAPIDev>
            <RealTimeAPI></RealTimeAPI>
            <LegacyAPIModernization></LegacyAPIModernization>
            <APITechStack></APITechStack>
        </div>
    );
};

export default ApiDevelopment;