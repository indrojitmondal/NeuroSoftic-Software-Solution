import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import CustomWebApp from './CustomWebApp/CustomWebApp';
import BusinessSoftware from './BusinessSoftware/BusinessSoftware';
import CmsWebsite from './CmsWebsite/CmsWebsite';
import SaasMvp from './SaasMvp/SaasMvp';
import OurTechStack from '../../../Home/OurTechStack/OurTechStack';
import WebTechStack from './WebTechStack/WebTechStack';



const Website = () => {
  return (
    <div>
      <CategoryHeadline heading={'Website & Software Development'} />
      <CustomWebApp></CustomWebApp>
      <BusinessSoftware></BusinessSoftware>
      <SaasMvp></SaasMvp>
      <CmsWebsite></CmsWebsite>
      <WebTechStack></WebTechStack>
      
    </div>
  );
};

export default Website;
