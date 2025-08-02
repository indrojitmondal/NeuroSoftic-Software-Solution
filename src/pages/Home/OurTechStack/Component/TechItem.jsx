import React from 'react';

const TechItem = ({name, icon}) => {
    return (
        <div className="flex  p-2   flex-col items-center space-y-2">

       {icon}
     <p className="font-bold">{name}</p>
  
      </div>
    );
};

export default TechItem;