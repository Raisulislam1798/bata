import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

const Stories = () => {
    return (
        <div className='container max-w-10/12 lg:max-w-6xl mx-auto mt-8'>
            <p className='text-gray-600 text-xs '>Bata Journal</p>
            <div className='flex items-center justify-between'>
                <h1 className='text-3xl text-black font-semibold'>Stories</h1>
                <p className='text-xs flex gap-1 border-b '>All stories <FaArrowRightLong /></p>
            </div>

            <div className='mt-8  flex flex-col   gap-5 lg:flex-row '>

                <div className="w-full max-w-2xl">
                    <Link
                        href=""
                        className="group block overflow-hidden rounded-2xl bg-neutral-100"
                    >
                        <Image
                            src="https://www.batabd.com/cdn/shop/articles/IMAGE-1_64f50f7f-8f77-46ad-832d-b9b3022a696a.jpg?v=1790219930&width=1200"
                            alt="Founder's Day: Moving Forward Together"
                            width={900}
                            height={560}
                            className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                    </Link>

                    <div className="mt-4 space-y-2">
                        <p className="text-xs font-medium text-neutral-400">
                            Sep 24, 2026 · 3 min read · Bata Bangladesh
                        </p>

                        <h3 className="text-xl font-semibold text-neutral-900">
                            <Link
                                href=""
                                className="decoration-neutral-900 underline-offset-4 hover:underline"
                            >
                                Founder&apos;s Day: Moving Forward Together
                            </Link>
                        </h3>

                        <p className="text-sm leading-relaxed text-neutral-500">
                            Founder&apos;s Day: Moving Forward Together At Bata, we believe in the
                            power of unity, thousands of employees around the world, connected by a
                            simple...
                        </p>

                        <p className='flex gap-1 items-center'>Read story <FaArrowRightLong /></p>
                    </div>


                </div>

                <div className="flex w-full max-w-md flex-col">
                    <div className="group flex items-center gap-4 border-b border-neutral-200 py-4">
                        <Link
                            href="/"
                            className="h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-100"
                        >
                            <Image
                                src="https://cdn.shopify.com/s/files/1/2287/9679/files/SF-25-26-web-Collection-page-banner.jpg?v=1761641556"
                                alt="Step into the Sneakerverse with Bata's Sneaker Fest"
                                width={240}
                                height={160}
                                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                            />
                        </Link>
                        <div className="space-y-1">
                            <p className="text-[11px] font-medium text-neutral-400">
                                Dec 24, 2024 · 4 min read
                            </p>
                            <h4 className="text-xs font-semibold leading-snug text-neutral-900">
                                <Link
                                    href=""
                                    className="decoration-neutral-900 underline-offset-4 group-hover:underline"
                                >
                                    Step into the Sneakerverse with Bata&apos;s Sneaker Fest...
                                </Link>
                            </h4>
                        </div>
                    </div>

                    <div className="group flex items-center gap-4 border-b border-neutral-200 py-4">
                        <Link
                            href="/"
                            className="h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-100"
                        >
                            <Image
                                src="https://cdn.shopify.com/s/files/1/2287/9679/files/EidMomentsStyledByBata.png?v=1710746762"
                                alt="Eid Moments Styled By Bata"
                                width={240}
                                height={160}
                                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                            />
                        </Link>
                        <div className="space-y-1">
                            <p className="text-[11px] font-medium text-neutral-400">
                                Mar 18, 2024 · 5 min read
                            </p>
                            <h4 className="text-xs font-semibold leading-snug text-neutral-900">
                                <Link
                                    href=""
                                    className="decoration-neutral-900 underline-offset-4 group-hover:underline"
                                >
                                    Eid Moments Styled By Bata
                                </Link>
                            </h4>
                        </div>
                    </div>

                    <div className="group flex items-center gap-4 border-b border-neutral-200 py-4">
                        <Link
                            href="/"
                            className="h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-100"
                        >
                            <Image
                                src="https://cdn.shopify.com/s/files/1/2287/9679/files/Header.png?v=1680754191"
                                alt="Celebrate Your Eid ul-Fitr 2023 in Style with Bata"
                                width={240}
                                height={160}
                                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                            />
                        </Link>
                        <div className="space-y-1">
                            <p className="text-[11px] font-medium text-neutral-400">
                                Apr 6, 2023 · 5 min read
                            </p>
                            <h4 className="text-xs font-semibold leading-snug text-neutral-900">
                                <Link
                                    href=""
                                    className="decoration-neutral-900 underline-offset-4 group-hover:underline"
                                >
                                    Celebrate Your Eid ul-Fitr 2023 in Style with Bata
                                </Link>
                            </h4>
                        </div>
                    </div>

                    <div className="group flex items-center gap-4 pt-4">
                        <Link
                            href="/"
                            className="h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-100"
                        >
                            <Image
                                src="https://cdn.shopify.com/s/files/1/2287/9679/files/1.png?v=1678769505"
                                alt="The Ultimate Sneaker Fest For Sneakerheads"
                                width={240}
                                height={160}
                                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                            />
                        </Link>
                        <div className="space-y-1">
                            <p className="text-[11px] font-medium text-neutral-400">
                                Mar 14, 2023 · 4 min read
                            </p>
                            <h4 className="text-xs font-semibold leading-snug text-neutral-900">
                                <Link
                                    href=""
                                    className="decoration-neutral-900 underline-offset-4 group-hover:underline"
                                >
                                    The Ultimate Sneaker Fest For Sneakerheads
                                </Link>
                            </h4>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default Stories;