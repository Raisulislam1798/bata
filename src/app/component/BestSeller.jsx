import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaAngleLeft, FaAngleRight, FaArrowRightLong } from 'react-icons/fa6';

const BestSeller = () => {
    return (
        <div className='max-w-10/12 lg:max-w-6xl mx-auto my-8 '>
            <div className='flex items-center justify-between  mb-6'>
                <div className='flex gap-x-6 text-2xl font-semibold'>
                    <button>Best Sellers</button>
                    <button>Featured</button>
                </div>

                <div className='flex gap-6 justify-center items-center'>
                    <p className='text-black text-xs border-b w-fit flex justify-center items-center gap-x-1 '>
                        Shop all <FaArrowRightLong />
                    </p>
                    <div className='flex gap-x-3 '>
                        <p className='h-fit w-fit rounded-full p-2 border hidden lg:block'>
                            <FaAngleLeft />
                        </p>
                        <p className='h-fit w-fit rounded-full p-2 border hidden lg:block'>
                            <FaAngleRight />
                        </p>
                    </div>
                </div>
            </div>

            <div className=' grid grid-cols-2 lg:grid-cols-4 gap-3'>
                <div>
                    <div className='bg-slate-100 group  overflow-hidden rounded-xl max-w-60 min-h-60 flex items-center justify-center relative'>
                        <div className='absolute top-3 shadow-sm right-3 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-115 hover:text-red-500'><CiHeart /></div>
                        <div>
                            <Image src={"https://www.batabd.com/cdn/shop/files/1_75d9cce3-1b68-496f-9a36-4a33efed1cc7.jpg?v=1789644019&width=450"}
                                height={800} width={800}
                                alt='show' className='max-h-48 w-auto transition-transform duration-300 hover:-translate-y-4 hover:scale-105 mix-blend-multiply' />
                        </div>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>

                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            NORTH STAR
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                            NORTH STAR CONVERSION 2 MENS CANVAS F.TIME
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            Tk 1,299
                        </p>
                    </div>
                </div>


                <div>
                    <div className='bg-slate-100 group  overflow-hidden rounded-xl max-w-60 min-h-60 flex items-center justify-center relative'>
                        <div className='absolute top-3 shadow-sm right-3 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-115 hover:text-red-500'><CiHeart /></div>
                        <div>
                            <Image src={"https://www.batabd.com/cdn/shop/products/8899032_700X650_1.jpg?v=1756580437&width=450"}
                                height={800} width={800}
                                alt='show' className='max-h-48 w-auto transition-transform duration-300 hover:-translate-y-4 hover:scale-105  mix-blend-multiply' />
                        </div>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>

                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            NORTH STAR
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">

                            North Star Canvas Shoe
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            Tk 999
                        </p>
                    </div>
                </div>


                <div>
                    <div className='bg-slate-100 group  overflow-hidden rounded-xl max-w-60 min-h-60 flex items-center justify-center relative'>
                        <div className='absolute top-3 shadow-sm right-3 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-115 hover:text-red-500'><CiHeart /></div>
                        <div>
                            <Image src={"https://www.batabd.com/cdn/shop/files/8899039_1.jpg?v=1773285572&width=450"}
                                height={800} width={800}
                                alt='show' className='max-h-48 w-auto transition-transform duration-300 hover:-translate-y-4 hover:scale-105  mix-blend-multiply' />
                        </div>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>

                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            NORTH STAR
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">

                            NORTH STAR NADAL MENS CANVAS F.TIME
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            Tk 999
                        </p>
                    </div>
                </div>


                <div>
                    <div className='bg-slate-100 group overflow-hidden rounded-xl max-w-60 min-h-60 flex items-center justify-center relative'>
                        <div className='absolute top-3 shadow-sm right-3 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-115 hover:text-red-500'><CiHeart /></div>
                        <div>
                            <Image src={"https://www.batabd.com/cdn/shop/products/1_14431d83-46b5-4e5c-8345-efd51b2baf7b.jpg?v=1756578973&width=450"}
                                height={800} width={800}
                                alt='show' className='max-h-48 w-auto transition-transform duration-300 hover:-translate-y-4 hover:scale-105  mix-blend-multiply' />
                        </div>

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-4 rounded-xl bg-white p-3 opacity-0 shadow-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="mb-2 text-[10px] font-medium tracking-wider text-gray-500 uppercase">
                                QUICK ADD - SELECT SIZE
                            </p>
                            <div className="flex gap-1">
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    3
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    4
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    5
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    6
                                </Link>
                                <Link
                                    href=""
                                    className="flex-1 rounded border border-gray-200 bg-white py-1 text-center text-xs font-medium text-black transition hover:bg-black hover:text-white"
                                >
                                    7
                                </Link>
                            </div>
                        </div>

                    </div>

                    <div className="mt-3 max-w-60 space-y-1.5">
                        <p className="text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                            NORTH STAR
                        </p>
                        <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">

                            Hush Puppies IRVING BANKER Slip-On Formal Shoe
                        </h3>
                        <p className="pt-0.5 text-sm font-semibold text-gray-900">
                            Tk 15,999
                        </p>
                    </div>
                </div>




            </div>
        </div>
    );
};

export default BestSeller;