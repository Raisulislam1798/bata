import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiHeart, CiRuler, CiShare2 } from "react-icons/ci";
import { FaWhatsapp, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaChevronDown } from 'react-icons/fa6';
import { FiMinus, FiPlus, FiShoppingBag, FiTruck, FiRefreshCw, FiPackage, FiClipboard, FiChevronDown, FiFileText, FiGift, FiShield, } from "react-icons/fi";

const SingleItem = () => {
    return (
        <div className='my-12 '>
            <div>
                <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

                        <div className="lg:col-span-7">
                            <div className="flex flex-col gap-4">

                                <div className="group relative aspect-4/3 w-full overflow-hidden rounded-sm bg-neutral-100">
                                    <Image
                                        src="https://www.batabd.com/cdn/shop/files/1_305fbc7e-bd95-4182-99c2-2589f2e3afd6.jpg?v=1791781033&width=2400"
                                        alt="Product image 1"
                                        fill
                                        className="object-contain p-6 mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                    />
                                </div>


                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    <div className="group relative aspect-square w-full overflow-hidden rounded-sm bg-neutral-100">
                                        <Image
                                            src="https://www.batabd.com/cdn/shop/files/2_89cc71d0-1887-499a-9d36-45d823fac22c.jpg?v=1791781033&width=2400"
                                            alt="Product image 2"
                                            fill
                                            className="object-contain p-6 mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                        />
                                    </div>


                                    <div className="group relative aspect-square w-full overflow-hidden rounded-sm bg-neutral-100">
                                        <Image
                                            src="https://www.batabd.com/cdn/shop/files/3_7b5b1b21-3d06-469b-a9e2-f90c637fb57f.jpg?v=1791781033&width=2400"
                                            alt="Product image 3"
                                            fill
                                            className="object-contain p-6 mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="group relative aspect-square w-full overflow-hidden rounded-sm bg-neutral-100">
                                        <Image
                                            src="https://www.batabd.com/cdn/shop/files/4_89407cad-b1af-4e7e-a25c-ba8665e7a7ad.jpg?v=1791781033&width=2400"
                                            alt="Product image 4"
                                            fill
                                            className="object-contain p-6 mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="group relative aspect-square w-full overflow-hidden rounded-sm bg-neutral-100">
                                        <Image
                                            src="https://www.batabd.com/cdn/shop/files/5_23207103-78dc-46fa-b94e-43b006711255.jpg?v=1791781033&width=2400"
                                            alt="Product image 5"
                                            fill
                                            className="object-contain p-6 mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-105"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-5 lg:col-span-5 lg:px-4">

                            <div className="flex items-center gap-3 text-[11px] font-medium tracking-wider text-neutral-500 uppercase">
                                <span>WEINBRENNER</span>
                                <span>Code 8407060</span>
                            </div>


                            <div>
                                <h1 className="text-2xl font-medium text-neutral-900 sm:text-3xl">
                                    Weinbrenner Harrod
                                </h1>
                                <p className="mt-2 text-lg font-medium text-neutral-900">Tk 3,299</p>
                                <p className="mt-1 text-[11px] text-neutral-400">
                                    Prices and offers are valid only at batabd.com
                                </p>
                            </div>


                            <div className="flex items-center gap-2 text-xs">
                                <span className="text-neutral-500">Color</span>
                                <span className="h-3 w-3 rounded-full bg-[#6b7044]" />
                                <span className="font-medium text-neutral-800">Olive</span>
                            </div>


                            <div>
                                <div className="mb-2.5 flex items-center justify-between text-xs">
                                    <span className="cursor-pointer font-medium text-neutral-800">
                                        Size
                                    </span>
                                    <button
                                        type="button"
                                        className="flex cursor-pointer items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-900"
                                    >
                                        <CiRuler className="text-base" />
                                        <span className="underline underline-offset-4">Size Chart</span>
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    <button
                                        type="button"
                                        disabled
                                        className="flex h-9 w-11 cursor-not-allowed items-center justify-center rounded-sm border border-neutral-100 bg-neutral-50 text-xs font-medium text-neutral-300"
                                    >
                                        6
                                    </button>
                                    <button
                                        type="button"
                                        className="flex h-9 w-11 cursor-pointer items-center justify-center rounded-sm border border-neutral-200 bg-white text-xs font-medium text-neutral-800 transition-all duration-200 hover:border-neutral-900"
                                    >
                                        7
                                    </button>
                                    <button
                                        type="button"
                                        className="flex h-9 w-11 cursor-pointer items-center justify-center rounded-sm border border-neutral-200 bg-white text-xs font-medium text-neutral-800 transition-all duration-200 hover:border-neutral-900"
                                    >
                                        8
                                    </button>
                                    <button
                                        type="button"
                                        className="flex h-9 w-11 cursor-pointer items-center justify-center rounded-sm border border-neutral-200 bg-white text-xs font-medium text-neutral-800 transition-all duration-200 hover:border-neutral-900"
                                    >
                                        9
                                    </button>
                                    <button
                                        type="button"
                                        className="flex h-9 w-11 cursor-pointer items-center justify-center rounded-sm border border-neutral-200 bg-white text-xs font-medium text-neutral-800 transition-all duration-200 hover:border-neutral-900"
                                    >
                                        10
                                    </button>
                                </div>
                            </div>


                            <div className="flex flex-wrap items-center gap-3 pt-1">

                                <div className="flex items-center gap-2 rounded-full border border-neutral-200 px-2 py-1">
                                    <button
                                        type="button"

                                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-200/70"
                                    >
                                        <FiMinus className="text-xs" />
                                    </button>
                                    <span className="min-w-5 text-center text-xs font-medium text-neutral-900">
                                        1
                                    </span>
                                    <button
                                        type="button"

                                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-200/70"
                                    >
                                        <FiPlus className="text-xs" />
                                    </button>
                                </div>


                                <button
                                    type="button"
                                    className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-black text-white"
                                >
                                    <FiShoppingBag className="text-sm" />
                                    <span>Select size</span>
                                </button>


                                <button
                                    type="button"

                                    className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-neutral-800 border border-neutral-100 hover:border-black"
                                >

                                    <CiHeart className="relative z-10 text-xl text-neutral-800 group-hover:text-red-600" />
                                </button>
                            </div>

                            <button
                                type="button"
                                className="h-11 w-full cursor-pointer rounded-full border border-neutral-600 bg-white text-xs font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-600 hover:text-white"
                            >
                                Buy It now
                            </button>

                            <div className="flex items-start gap-3 rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-red-50 px-5 py-4">
                                <FiPackage className="mt-0.5 shrink-0 text-lg text-red-600" />
                                <p className="text-sm leading-snug text-neutral-800">
                                    Check your pair in front of the delivery person before you accept it
                                </p>
                            </div>




                            <div className="text-xs leading-relaxed text-neutral-600">
                                <h2 className="mb-1.5 text-sm font-medium text-neutral-900">
                                    Description
                                </h2>
                                <p>
                                    An olive-green casual loafer with a relaxed silhouette and versatile
                                    everyday styling. Features: Easy slip-on construction, moccasin
                                    detailing and contrasting sole. Tips: Suitable for casual outings and
                                    travel; brush away...
                                </p>
                                <button
                                    type="button"
                                    className="mt-1.5 cursor-pointer flex items-center justify-center gap-3 underline underline-offset-4 text-xs font-medium text-neutral-800 transition-colors duration-200 hover:text-red-600"
                                >
                                    See more <FaChevronDown />
                                </button>
                            </div>


                            <div className="grid grid-cols-2  pt-1 text-xs">
                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        TYPE
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">
                                        Casual Outdoor Shoe
                                    </p>
                                </div>

                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        GENDER
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">Men&apos;s</p>
                                </div>

                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        UPPER
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">Synthetic</p>
                                </div>

                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        IN-SOLE
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">Molded Insole</p>
                                </div>

                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        OUTSOLE
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">TPR</p>
                                </div>

                                <div className="rounded-sm border border-neutral-200 p-3 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        COLOR
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">Olive</p>
                                </div>

                                <div className=" rounded-sm border border-neutral-200 p-3 col-span-1 lg:col-span-2 lg:rounded-none">
                                    <p className="text-[10px] tracking-wider text-neutral-400 uppercase">
                                        CLOSING
                                    </p>
                                    <p className="mt-1 font-medium text-neutral-800">Close</p>
                                </div>
                            </div>

                            <div className="space-y-2  bg-neutral-100 rounded-xl p-3 text-xs text-neutral-600">
                                <div className="flex items-center gap-2.5">
                                    <FiTruck className="shrink-0 text-sm text-neutral-800" />
                                    <span>Delivery in 3-5 working days in Dhaka, 7-10 outside</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <FiRefreshCw className="shrink-0 text-xs text-neutral-800" />
                                    <span>Size exchange within 7 days of delivery</span>
                                </div>
                            </div>




                            <div className="flex items-center gap-3 pt-2">
                                <span className="text-xs text-neutral-500">Share</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-700 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        <CiShare2 className="text-sm" />
                                    </button>

                                    <button
                                        type="button"

                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-700 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        <FaWhatsapp className="text-sm" />
                                    </button>

                                    <button
                                        type="button"
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-700 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        <FaFacebookF className="text-xs" />
                                    </button>

                                    <button
                                        type="button"
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-700 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:text-neutral-900"
                                    >
                                        <FaLinkedinIn className="text-xs" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 items-start gap-8 border-t border-neutral-200 pt-8 lg:grid-cols-12">

                            <div className="space-y-4 lg:col-span-5">
                                <h2 className="text-base font-medium text-neutral-900">
                                    Terms and Conditions
                                </h2>

                                <div className="space-y-3.5 text-xs leading-relaxed bg-neutral-100 rounded-xl p-3 text-neutral-500">
                                    <p>
                                        Dear Customer, we try our best from our end to provide you the best
                                        customer experience.
                                    </p>

                                    <div className='text-black'>
                                        <p>
                                            The delivery of your order is subjected to availability of stock.
                                        </p>
                                        <br />

                                        <p>
                                            Check and receive your product in front of the delivery man. If your
                                            product is damaged, defective, incorrect or has any mismatch in size or
                                            pricing issue at the time of delivery, please return it immediately to the
                                            delivery person.
                                        </p>
                                    </div>

                                    <p>
                                        For any assistance, you can call our customer service at 09666200300.
                                        (9:00am to 9:00pm except Govt. holidays) But in case if you couldn&apos;t reach
                                        the customer service, you can provide your issue details after selecting the
                                        proper issue section in our{" "}
                                        <Link
                                            href=""
                                            className="underline underline-offset-4 text-neutral-900"
                                        >
                                            Report Issue Section.
                                        </Link>
                                    </p>
                                </div>
                            </div>


                            <div className=" lg:col-span-7">

                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs border-b border-neutral-200  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>
                                            <FiClipboard className="text-sm text-neutral-500" />
                                        </span>
                                        <span>Ordering Policy</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400" />
                                </div>


                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs border-b border-neutral-200  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>
                                            <FiTruck className="text-sm text-neutral-500" />
                                        </span>
                                        <span>Shipping Policy</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400" />
                                </div>

                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs border-b border-neutral-200  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>

                                            <FiRefreshCw className="text-sm text-neutral-800" />
                                        </span>
                                        <span>Size Change</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400" />
                                </div>

                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs border-b border-neutral-200  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>
                                            <FiFileText className="text-sm text-neutral-800" />
                                        </span>
                                        <span>Refund</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400" />
                                </div>

                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs border-b border-neutral-200  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>
                                            <FiGift className="text-sm text-neutral-800" />
                                        </span>
                                        <span>Gift Vouchers</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400" />
                                </div>

                                <div className="flex cursor-pointer items-center justify-between py-4 text-xs  text-neutral-700 transition-colors hover:text-neutral-900">
                                    <div className="flex items-center gap-3">
                                        <span className='p-2 rounded-full bg-neutral-100'>
                                            <FiShield className="text-sm text-neutral-800" />
                                        </span>

                                        <span>Warranty Claim Issue</span>
                                    </div>
                                    <FiChevronDown className="text-sm text-neutral-400 " />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default SingleItem;