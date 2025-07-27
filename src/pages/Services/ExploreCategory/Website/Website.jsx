import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import CustomWebApp from './CustomWebApp/CustomWebApp';
import BusinessSoftware from './BusinessSoftware/BusinessSoftware';
import CmsWebsite from './CmsWebsite/CmsWebsite';
import SaasMvp from './SaasMvp/SaasMvp';



const Website = () => {
  return (
    <div>
      <CategoryHeadline heading={'Website & Software Development'} />
      <CustomWebApp></CustomWebApp>
      <BusinessSoftware></BusinessSoftware>
      <SaasMvp></SaasMvp>
      <CmsWebsite></CmsWebsite>
      
    </div>
  );
};

export default Website;
