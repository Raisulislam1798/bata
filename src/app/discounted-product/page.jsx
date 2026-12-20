import React from 'react';
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { TbRulerMeasure } from "react-icons/tb";
import { LuArrowUpDown } from "react-icons/lu";
import { BsGrid3X3Gap, BsGridFill } from "react-icons/bs";
import Link from 'next/link';
import Image from 'next/image';
import { CiHeart } from 'react-icons/ci';

const DiscountedProduct = () => {
    return (
        <div className='max-w-6xl mx-auto mb-8'>
            <h1 className="w-6xl left-0 text-5xl font-bold text-black mt-8 border-b border-neutral-300 pb-3">
                Discounted Products
            </h1>

            <div className="flex w-full flex-wrap items-center justify-between gap-3 py-3">


                <button
                    type="button"
                    className="flex cursor-pointer items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                    <HiOutlineAdjustmentsHorizontal className="h-4 w-4" />
                    <span>Filters</span>
                </button>


                <div className="flex flex-wrap items-center gap-2.5">
                    <span className="mr-1 text-xs font-medium text-neutral-600">
                        <samp className='text-black font-semibold'>2128</samp> styles
                    </span>

                    <button
                        type="button"
                        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition hover:border-neutral-900"
                    >
                        <TbRulerMeasure className="h-3.5 w-3.5 text-red-500" />
                        <span>My size</span>
                    </button>

                    <button
                        type="button"
                        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition hover:border-neutral-900"
                    >
                        <LuArrowUpDown className="h-3.5 w-3.5" />
                        <span>Sort: Newest</span>
                    </button>


                    <div className="flex items-center border rounded-full gap-1 pl-1">
                        <button
                            type="button"

                            className="flex h-8 w-8 cursor-pointer items-center justify-center 
                             text-neutral-500 
                             "
                        >
                            <BsGrid3X3Gap className="h-3.5 w-3.5" />
                        </button>

                        <button
                            type="button"

                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-neutral-900"
                        >
                            <BsGridFill className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-5 gap-2 '>

                <div className='col-span-1 '>


                    <details open className="group  border-t border-neutral-200 bg-white px-4 py-3 w-60">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">

                                <span>Brand</span>
                            </span>


                            <svg
                                className="h-4 w-4 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </summary>

                        <div className="mt-3 flex flex-wrap gap-2  pt-3">
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Bata
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Hush Puppies
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Adidas
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Weinbrenner
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                North Star
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Power
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Ambassador
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Mocassino
                            </button>
                        </div>

                    </details>

                    <details open className="group  border-t border-neutral-200 bg-white px-4 py-3 w-60">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">

                                <span>Gender</span>
                            </span>


                            <svg
                                className="h-4 w-4 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </summary>

                        <div className="mt-3 flex flex-wrap gap-2  pt-3">
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Man
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Women
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Children
                            </button>
                            <button type="button" className="rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs text-neutral-700 hover:border-black">
                                Accessories
                            </button>

                        </div>

                    </details>

                    <details open className="group  border-t border-neutral-200 bg-white px-4 py-3 w-60">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">

                                <span>Color</span>
                            </span>


                            <svg
                                className="h-4 w-4 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </summary>

                        <div className="mt-3 flex flex-wrap gap-2  pt-3">
                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#d8c3a5]" />
                                <span>Beige</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#6b4423]" />
                                <span>Brown</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full border border-neutral-300 bg-white" />
                                <span>White</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#f49ac2]" />
                                <span>Pink</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#2563eb]" />
                                <span>Blue</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-black" />
                                <span>Black</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#dc2626]" />
                                <span>Red</span>
                            </button>

                            <button type="button" className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 transition hover:scale-105 hover:border-black">
                                <span className="h-3.5 w-3.5 rounded-full bg-[#cbd5e1]" />
                                <span>Silver</span>
                            </button>

                        </div>

                    </details>


                    <details open className="group  border-t border-neutral-200 bg-white px-4 py-3 w-60">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">

                                <span>Price</span>
                            </span>


                            <svg
                                className="h-4 w-4 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </summary>

                        <div className="mt-3 flex flex-wrap gap-2  pt-3">

                            <input type="range" min={0} max="100" value="40" className="range range-neutral" />



                            <div className="grid grid-cols-2 gap-2">

                                <div className="flex rounded-sm flex-1 items-center justify-between border border-neutral-200 px-2.5 py-1.5">
                                    <span className="text-[10px] text-neutral-400">MIN</span>
                                    <span className="text-neutral-700">0</span>
                                </div>

                                <div className="flex rounded-sm flex-1 items-center justify-between border border-neutral-200 px-2.5 py-1.5">
                                    <span className="text-[10px] text-neutral-400">MAX</span>
                                    <span className="text-neutral-700">6050</span>
                                </div>

                                <button
                                    type="button"
                                    className="cursor-pointer rounded-sm border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    Under 1,000
                                </button>
                                <button
                                    type="button"
                                    className="cursor-pointer rounded-sm border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    1,001-1,500
                                </button>
                                <button
                                    type="button"
                                    className="cursor-pointer rounded-sm border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    1,501-2,000
                                </button>
                                <button
                                    type="button"
                                    className="cursor-pointer rounded-sm border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    2,001-3,000
                                </button>
                                <button
                                    type="button"
                                    className="cursor-pointer rounded-sm border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    3,001-4,000
                                </button>
                                <button
                                    type="button"
                                    className="cursor-pointer border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    4,001-5,000
                                </button>
                                <button
                                    type="button"
                                    className=" rounded-sm cursor-pointer border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:border-black"
                                >
                                    Above 5,000
                                </button>
                            </div>

                        </div>

                    </details>

                    <details open className="group  border-t border-neutral-200 bg-white px-4 py-3 w-60">
                        <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">

                                <span>Size</span>
                            </span>


                            <svg
                                className="h-4 w-4 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </summary>

                        <div className="mt-3 flex flex-wrap gap-2  pt-3">
                            <div className="grid w-60 grid-cols-5 gap-2">
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">1</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">2</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">3</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">4</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">5</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">6</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">7</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">8</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">9</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">10</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">11</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">12</button>
                                <button type="button" className="cursor-pointer rounded-sm border border-neutral-200 py-1.5 text-xs text-neutral-700 hover:border-black">13</button>
                            </div>


                        </div>

                    </details>


                </div>

                <div className='col-span-4 grid grid-cols-2 lg:grid-cols-4 gap-3 ml-5'>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="../singleitem" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/products/8899032_700X650_2.jpg?v=1756580437&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/products/1_14431d83-46b5-4e5c-8345-efd51b2baf7b.jpg?v=1756578973&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_be426c7e-98ae-4d1f-9928-a1fa6912e5c0.jpg?v=1791106163&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>

                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_d000a529-d5d2-47c6-ab00-9f111c2aba59.jpg?v=1790867304&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="../singleitem" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/products/8899032_700X650_2.jpg?v=1756580437&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/products/1_14431d83-46b5-4e5c-8345-efd51b2baf7b.jpg?v=1756578973&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_be426c7e-98ae-4d1f-9928-a1fa6912e5c0.jpg?v=1791106163&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>

                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>


                    <div>
                        <div className="group relative flex min-h-64 max-w-60 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4">
                            <button
                                type="button"
                                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-xs transition-transform duration-300 hover:scale-110 hover:text-red-500"
                            >
                                <CiHeart className="text-xl" />
                            </button>

                            <Link href="/" className="flex items-center justify-center">
                                <Image
                                    src="https://www.batabd.com/cdn/shop/files/1_d000a529-d5d2-47c6-ab00-9f111c2aba59.jpg?v=1790867304&width=450"
                                    alt="product"
                                    width={800}
                                    height={800}
                                    className="max-h-48 w-auto mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-4 group-hover:scale-105"
                                />
                            </Link>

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
                                <Link href="">WEINBRENNER</Link>
                            </p>
                            <h3 className="text-xs font-medium leading-snug tracking-wide text-gray-800 uppercase">
                                <Link href="">WEINBRENNER TERRA SOFT 300 WEINBRENNER</Link>
                            </h3>
                            <p className="pt-0.5 text-sm font-semibold text-gray-900">
                                <Link href="">Tk 7,999</Link>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>


    );
};

export default DiscountedProduct;