import React from 'react';
import Eror from "../../../src/assets/error-404.png"

const Error = () => {
    return (
        <div>
            <div className='flex justify-center mt-20'>
            <img src={Eror} alt="" />
            
        </div>
       <h2 className='text-6xl text-center mt-5 font-stretch-125% font-bold'>Not Found</h2>
        </div>
    );
};

export default Error;