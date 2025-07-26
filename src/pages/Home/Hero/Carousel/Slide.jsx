import { Link } from 'react-router';

const Slide = ({ image}) => {
  return (
    <div
      className='w-full bg-center bg-cover h-[35rem]'
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      
    </div>
  );
};

export default Slide;