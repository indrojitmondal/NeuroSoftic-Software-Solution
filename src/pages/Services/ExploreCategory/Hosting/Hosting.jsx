import React from 'react';
import CategoryHeadline from '../../../../components/ServicesCategoryHeadline/CategoryHeadline';
import DomainHosting from './DomainHosting';
import SecureHosting from './SecureHosting';
import FullOnlineSetup from './FullOnlineSetup';

const Hosting = () => {
    return (
        <div>
              <CategoryHeadline heading={'Domain & Hosting Services'}></CategoryHeadline>
              <DomainHosting></DomainHosting>
              <SecureHosting></SecureHosting>
              <FullOnlineSetup></FullOnlineSetup>
        </div>
    );
};

export default Hosting;