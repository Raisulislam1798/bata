import React from 'react';
import { BsTelephone } from 'react-icons/bs';
import { CiLocationOn } from 'react-icons/ci';

const BlackNav = () => {
    return (
        <div className='bg-black w-full h-10'>
            <div className='flex items-center justify-between max-w-6xl mx-auto'>
                <div className='text-slate-300 flex gap-3 justify-center items-center text-xs pt-2 hover:text-white'> <CiLocationOn /> Fin A Store</div>
                <div className='text-white text-xs pt-2 font-semibold'>Buy gift vouchers online, redeem at any Bata store</div>
                <div className='text-slate-300 flex gap-3 justify-center items-center text-xs pt-2 hover:text-white'><BsTelephone /> Customer care: 09666200300</div>
            </div>
            
        </div>
    );
};

export default BlackNav;