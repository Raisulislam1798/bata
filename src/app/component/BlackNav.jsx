import React from 'react';
import { BsTelephone } from 'react-icons/bs';
import { CiLocationOn } from 'react-icons/ci';

const BlackNav = () => {
    return (
        <div className='bg-black w-full h-10'>
            <div className='flex text-center lg:items-center lg:justify-between  lg:max-w-6xl w-full mx-auto'>
                <div className='text-slate-300 gap-3 justify-center items-center text-xs pt-2 hover:text-white hidden lg:flex'> <CiLocationOn /> Find A Store</div>
                <div className='text-white text-xs pt-2 font-semibold w-fit mx-auto '>Buy gift vouchers online, redeem at any Bata store</div>
                <div className='text-slate-300  gap-3 justify-center items-center text-xs pt-2 hover:text-white hidden lg:flex'><BsTelephone /> Customer care: 09666200300</div>
            </div>
            
        </div>
    );
};

export default BlackNav;