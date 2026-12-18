import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const ShopyCatagory = () => {
    return (
        <div className='container max-w-10/12 lg:max-w-6xl mx-auto mt-20 '>
            <h1 className='text-2xl font-semibold text-black py-5'> Shop by Category</h1>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-2'>
                <Link
                    href={"/"}
                    className="group block w-full min-w-20 rounded-3xl bg-mist-100 p-5  "
                >
                    <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl">
                        <Image
                            src={"https://www.batabd.com/cdn/shop/files/1_4bc5efab-1b6a-4285-b370-00b6605e35b7.jpg?v=1796723781&width=500"}
                            alt={"image"}
                            width={300}
                            height={300}
                            className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                        />
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-gray-900">
                                Man
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">500 style</p>
                        </div>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-xs ">
                            →
                        </span>
                    </div>
                </Link>
                <Link
                    href={"/"}
                    className="group block w-full min-w-20 rounded-3xl bg-pink-100 p-5  "
                >
                    <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl">
                        <Image
                            src={"https://www.batabd.com/cdn/shop/files/1_bec47c72-b82b-4611-a24f-b0fc8aba7e7b.jpg?v=1796547740&width=500"}
                            alt={"image"}
                            width={300}
                            height={300}
                            className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                        />
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-gray-900">
                                Woman
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">748 style</p>
                        </div>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-xs ">
                            →
                        </span>
                    </div>
                </Link>
                <Link
                    href={"/"}
                    className="group block w-full min-w-20 rounded-3xl bg-amber-100 p-5  "
                >
                    <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl">
                        <Image
                            src={"https://www.batabd.com/cdn/shop/files/1_24d321b0-1ae9-4bdc-b380-ed87accd56f9.jpg?v=1797139088&width=500"}
                            alt={"image"}
                            width={300}
                            height={300}
                            className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                        />
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-gray-900">
                                Kids
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">449 style</p>
                        </div>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-xs ">
                            →
                        </span>
                    </div>
                </Link>
                <Link
                    href={"/"}
                    className="group block w-full min-w-20 rounded-3xl bg-emerald-50 p-5  "
                >
                    <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl">
                        <Image
                            src={"https://www.batabd.com/cdn/shop/files/1_563b2a27-b414-467b-8e6c-503bb8caf1e2.jpg?v=1794215932&width=500"}
                            alt={"image"}
                            width={300}
                            height={300}
                            className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
                        />
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-gray-900">
                                AAccessories
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">206 style</p>
                        </div>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-xs ">
                            →
                        </span>
                    </div>
                </Link>

            </div>
            <div className='overflow-hidden rounded-2xl mt-4 '>
                <Image src={"https://www.batabd.com/cdn/shop/files/Bata-bd-GV-20_-web-banner.jpg?v=1796616405&width=1500"}
                    height={1200}
                    width={2400}
                    alt='banner'
                    className='h-full w-full object-contain transition-transform duration-300 hover:scale-102' />
            </div>
        </div>
    );
};

export default ShopyCatagory;